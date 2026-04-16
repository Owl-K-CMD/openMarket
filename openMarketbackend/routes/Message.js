const Message = require('../models/message');
const express = require('express');
const messageRouter = express.Router();

messageRouter.get('/getMessagesByConversation/:conversationId', async (req, res) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .sort({ createdAt: 1 })
      .populate('sender', 'name')
      .populate('receiver', 'name')
      .populate('commodity', 'title');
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
    }).sort({ createdAt: 1 })
    .populate('sender', 'name')
    .populate('receiver', 'name')
    .populate('commodity', 'title');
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
    }).sort({ createdAt: 1 })
    .populate('sender', 'name')
    .populate('receiver', 'name')
    .populate('commodity', 'title');
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.get('/unreadCounts/:id/:model', async (req, res) => {
  try {
    const { id, model } = req.params;

    const unreadCounts = await Message.aggregate([
      {
        $match: {
          receiver: id,
          receiverModel: model,
          isRead: false
        }
      },
      {
        $group: {
          _id: "$conversationId",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json(unreadCounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    .populate('sender', 'name')
    .populate('receiver', 'name')
    .populate('commodity', 'title');
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.post('/sendMessage', async (req, res) => {
  try {
    const { sender, senderModel, receiver, receiverModel, text, attachments, conversationId, commodity } = req.body;

    if (!sender || !senderModel || !receiver || !receiverModel || !text || !conversationId) {
      return res.status(400).json({ message: 'Missing required fields' });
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

        const io = req.app.get("io");

    io.to(receiver).emit("unreadUpdate", {
      conversationId,
      count: 1
    });
    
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