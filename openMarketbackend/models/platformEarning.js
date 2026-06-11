const mongoose = require("mongoose");

const platformEarningSchema = new mongoose.Schema({
  amount: Number,
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" }
}, { timestamps: true });


platformEarningSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});

module.exports = mongoose.model("PlatformEarning", platformEarningSchema);