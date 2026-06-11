const mongoose = require("mongoose");

const vendorWalletSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
      unique: true,
    },
    balance: { type: Number, default: 0 },
    transactions: [
      {
        order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
        amount: Number,
        status: {
          type: String,
          enum: ["pending", "completed", "failed", "canceled", "processing"],
          default: "pending",
        },
        flutterwaveTransactionId: { type: String },
          paymentStatus: {
    type: String,
    enum: [
      "successful",
      "failed",
      "pending",
      "cancelled",
    ],
  },
        meta: {
          amountToCredit: { type: Number, default: 0 },
          platformFee: { type: Number, default: 0 },
        },
        type: { type: String, enum: ["credit", "debit"] },
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

//vendorWalletSchema.index({ vendor: 1 });

vendorWalletSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});

module.exports = mongoose.model("VendorWallet", vendorWalletSchema);
