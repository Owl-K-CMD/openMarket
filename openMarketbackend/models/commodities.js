const mongoose = require("mongoose");

const commoditySchema = new mongoose.Schema({
    title: String,
    description: String,
    unitPrice: { type: Number, required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor"},
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    images: [String],
    stock: Number,
    attributes: { type: mongoose.Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now },
    discount: { type: {
    type: String,
    enum: ['percentage', 'fixed'],
    default: null
  },
  value: {
    type: Number,
    default: 0
  },
  validUntil: {
    type: Date
  }
}
});

//commoditySchema.index({ title: 'text', description: 'text' });
commoditySchema.index({ vendor: 1 });
commoditySchema.index({ categoryId: 1 });
commoditySchema.index({ unitPrice: 1 });
commoditySchema.index({ stock: 1 });
commoditySchema.index({ createdAt: -1 });

commoditySchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Commodity', commoditySchema);