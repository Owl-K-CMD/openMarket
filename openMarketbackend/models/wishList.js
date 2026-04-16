const mongoose = require('mongoose');

const wishListSchema = new mongoose.Schema({
  commodity: { type: mongoose.Schema.Types.ObjectId, ref: "Commodity" },
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
}, { timestamps: true });

wishListSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
});
module.exports = mongoose.model('WishList', wishListSchema);