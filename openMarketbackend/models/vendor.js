const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    profilePicture: { type: String },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    emailVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    phoneNumber: { type: String, required: true },
    address: { type: String, required: true }
});

//vendorSchema.index({ email: 1 });
vendorSchema.index({ phoneNumber: 1 });
vendorSchema.index({ password: 1 });

vendorSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Vendor', vendorSchema);