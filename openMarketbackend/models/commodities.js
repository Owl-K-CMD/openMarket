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

commoditySchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Commodity', commoditySchema);