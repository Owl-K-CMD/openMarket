const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    profilePicture: {type: String},
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    emailVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    phoneNumber: { type: String, required: true },
    address: { type: String, required: true },
    password: { type: String, required: true}
    }, { timestamps: true });

//clientSchema.index({ email: 1 });
clientSchema.index({ phoneNumber: 1 });
clientSchema.index({ password: 1 });


clientSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model('Client', clientSchema);