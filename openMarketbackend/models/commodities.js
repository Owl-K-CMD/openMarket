const mongoose = require("mongoose");

const commoditySchema = new mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor"},
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    images: [String],
    stock: Number,
    attributes: { type: mongoose.Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now }
});

commoditySchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Commodity', commoditySchema);