const Message = require('../models/message');
const express = require('express');
const messageRouter = express.Router();

messageRouter.get('/getMessagesByConversation/:conversationId', async (req, res) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.get('/getMessageByClient/:clientId', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.params.clientId, senderModel: 'Client' },
        { receiver: req.params.clientId, receiverModel: 'Client' }
      ]
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.get('/getMessageByVendor/:vendorId', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.params.vendorId, senderModel: 'Vendor' },
        { receiver: req.params.vendorId, receiverModel: 'Vendor' }
      ]
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.post('/sendMessage', async (req, res) => {
  try {
    const { sender, senderModel, receiver, receiverModel, text, attachments, conversationId, commodity } = req.body;
/*
    if (!sender || !senderModel || !receiver || !receiverModel || !text || !conversationId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
*/
if(!sender) {
  return res.status(400).json({ message: 'Sender is required' });
}

if(!senderModel) {
  return res.status(400).json({ message: 'Sender model is required' });
}

if(!receiver) {
  return res.status(400).json({ message: 'Receiver is required' });
}

if(!receiverModel) {
  return res.status(400).json({ message: 'Receiver model is required' });
}

if(!text) {
  return res.status(400).json({ message: 'Message text is required' });
}

if(!conversationId) {
  return res.status(400).json({ message: 'Conversation ID is required' });
}
    const newMessage = new Message({
      sender,
      senderModel,
      receiver,
      receiverModel,
      text,
      attachments,
      conversationId,
      commodity
    });

    const savedMessage = await newMessage.save();
    res.status(201).json(savedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.post('/markAsRead', async (req, res) => {
  try {
    const { messageIds } = req.body;

    if (!messageIds || !Array.isArray(messageIds)) {
      return res.status(400).json({ message: 'messageIds must be an array' });
    }

    await Message.updateMany(
      { _id: { $in: messageIds } },
      { $set: { isRead: true } }
    );

    res.json({ message: 'Messages marked as read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.delete('/deleteMessage/:messageId', async (req, res) => {
  try{
    const { messageId } = req.params;

    await Message.findByIdAndDelete(messageId);

    res.json({ message: 'Message deleted successfully' });
  }catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = messageRouter;