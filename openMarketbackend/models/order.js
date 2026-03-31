const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true },

  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },

  items: [{ commodity: { type: mongoose.Schema.Types.ObjectId, ref: "Commodity" },
      quantity: Number, price: Number }],

  totalAmount: { type: Number, required: true },

  status: {type: String,
    enum: ["pending", "paid", "shipped", "delivered", "cancelled"], default: "pending"
  }

}, { timestamps: true });

orderSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Order', orderSchema);