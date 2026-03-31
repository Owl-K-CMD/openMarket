const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'senderModel'},
  senderModel: { type: String, required: true, enum: ['Client', 'Vendor', 'Admin']},

  receiver: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'receiverModel' },
  receiverModel: { type: String, required: true, enum: ['Client', 'Vendor', 'Admin'] },

  commodity: {type: mongoose.Schema.Types.ObjectId, ref: 'Commodity', default: null },

  text: { type: String, required: true },

  attachments: [{ url: String, type: String  } ],

  isRead: { type: Boolean, default: false },

  conversationId: { type: String, required: true },

  date: { type: Date, default: Date.now }

}, { timestamps: true });

messageSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})

module.exports = mongoose.model('Message', messageSchema);