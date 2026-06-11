const Message = require("../../models/message");
const express = require("express");
const messageRouter = express.Router();
const redisClient = require("../../utils/redis");

messageRouter.post("/sendMessage", async (req, res) => {
  try {
    const {
      sender,
      senderModel,
      receiver,
      receiverModel,
      text,
      attachments,
      conversationId,
      commodity,
    } = req.body;

    if (
      !sender ||
      !senderModel ||
      !receiver ||
      !receiverModel ||
      !text ||
      !conversationId
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const newMessage = new Message({
      sender,
      senderModel,
      receiver,
      receiverModel,
      text,
      attachments,
      conversationId,
      commodity,
    });

    const savedMessage = await newMessage.save();
    const keys = await redisClient.keys(`messages:conversation:${conversationId}:*`);

    if (keys.length > 0) {
      await redisClient.del(keys);
      console.log(`Cache invalidated for conversation ${conversationId}`);
    }

    const io = req.app.get("io");

    io.to(receiver).emit("unreadUpdate", {
      conversationId,
      count: 1,
    });

    res.status(201).json(savedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.post("/markAsRead", async (req, res) => {
  try {
    const { messageIds } = req.body;

    if (!messageIds || !Array.isArray(messageIds)) {
      return res.status(400).json({ message: "messageIds must be an array" });
    }

    await Message.updateMany(
      { _id: { $in: messageIds } },
      { $set: { isRead: true } },
    );

    res.json({ message: "Messages marked as read" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

messageRouter.delete("/deleteMessage/:messageId", async (req, res) => {
  try {
    const { messageId } = req.params;

    await Message.findByIdAndDelete(messageId);

    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = messageRouter;