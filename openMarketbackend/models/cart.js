const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  commodity: { type: mongoose.Schema.Types.ObjectId, ref: "Commodity" },
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  count: { type: Number, default: 1 },
  unitPrice: { type: Number, required: true }
}, { timestamps: true });

cartSchema.index({ commodity: 1 });
cartSchema.index({ client: 1 });
cartSchema.index({ vendor: 1 });
cartSchema.index({ createdAt: -1 });

cartSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
});
module.exports = mongoose.model('Cart', cartSchema);