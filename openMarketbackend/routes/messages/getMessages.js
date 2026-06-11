const Message = require("../../models/message");
const express = require("express");
const getMessageRouter = express.Router();
const redisClient = require("../../utils/redis");

const getMessageQuery = (filters = {}, lastMessageId) => {
  const query = { ...filters };

  if (lastMessageId) {
    query._id = { $lt: lastMessageId };
  }

  return query;
};

getMessageRouter.get("/getMessagesByConversation/:conversationId", async (req, res) => {
    try {
      const limit = Number(req.query.limit) || 20;
      const { lastMessageId } = req.query;

      const cachedKey = `messages:conversation:${req.params.conversationId}:${lastMessageId || "first"}:${limit}`;
      const cachedMessages = await redisClient.get(cachedKey);

      if (cachedMessages) {
        console.log("Serving messages from cache");
        return res.json(JSON.parse(cachedMessages));
      }

      const messages = await Message.find(
        getMessageQuery(
          { conversationId: req.params.conversationId },
          lastMessageId,
        ),
      )
        .sort({ _id: -1 })
        .populate({ path: "sender", select: "name"})
        .populate({ path: "receiver", select: "name" })
        .populate({ path: "commodity", select: "title" })
        .limit(limit)
        .select("sender receiver senderModel receiverModel text attachments isRead createdAt commodity conversationId date")
        .lean();

        const responseData = { messages,
        nextCursor:
          messages.length > 0
            ? messages[messages.length - 1]._id
            : null,
        hasMore: messages.length === limit,
    }
      await redisClient.set( cachedKey, JSON.stringify(responseData),
        {  Ex: 3600  }
      );
      res.json(responseData);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

getMessageRouter.get("/getMessageByClient/:clientId", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastMessageId } = req.query;

    const cachedKey = `messages:client:${req.params.clientId}:${lastMessageId || "first"}:${limit}`;
    const cachedMessages = await redisClient.get(cachedKey);

    if (cachedMessages) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedMessages));
    }

    const messages = await Message.find(
      getMessageQuery(
        {
          $or: [
            { sender: req.params.clientId, senderModel: "Client" },
            { receiver: req.params.clientId, receiverModel: "Client" },
          ],
        },
        lastMessageId,
      ),
    )
      .sort({ _id: -1 })
      .populate({ path: "sender", select: "name" })
      .populate({ path: "receiver", select: "name" })
      .populate({ path: "commodity", select: "title" })
      .select("sender receiver senderModel receiverModel text attachments isRead createdAt commodity conversationId")
      .limit(limit);

      const responseData = {
      messages,
        nextCursor:
          messages.length > 0
            ? messages[messages.length - 1]._id
            : null,
        hasMore: messages.length === limit,
    }
    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    );

    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

getMessageRouter.get("/getMessageByVendor/:vendorId", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastMessageId } = req.query;

    const cachedKey = `messages:vendor:${req.params.vendorId}:${lastMessageId || "first"}:${limit}`;
    const cachedMessages = await redisClient.get(cachedKey);

    if (cachedMessages) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedMessages));
    }

    const messages = await Message.find(
      getMessageQuery(
        {
          $or: [
            { sender: req.params.vendorId, senderModel: "Vendor" },
            { receiver: req.params.vendorId, receiverModel: "Vendor" },
          ],
        },
        lastMessageId,
      ),
    )
      .sort({ _id: -1 })
      .populate({ path: "sender", select: "name" })
      .populate({path: "receiver", select: "name" })
      .populate({path: "commodity", select: "title" })
      .select("sender receiver senderModel receiverModel text attachments isRead createdAt commodity conversationId")
      .limit(limit)
      .lean();

      const responseData = {
      messages,
        nextCursor:
          messages.length > 0
            ? messages[messages.length - 1]._id
            : null,
        hasMore: messages.length === limit,
    }

    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    );
    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

getMessageRouter.get("/unreadCounts/:id/:model", async (req, res) => {
  try {
    const { id, model } = req.params;

    const unreadCounts = await Message.aggregate([
      {
        $match: {
          receiver: id,
          receiverModel: model,
          isRead: false,
        },
      },
      {
        $group: {
          _id: "$conversationId",
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(unreadCounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

getMessageRouter.get("/", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastMessageId } = req.query;

    const cachedKey = `messages:all:${lastMessageId || "first"}:${limit}`;
    const cachedMessages = await redisClient.get(cachedKey);

    if (cachedMessages) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedMessages));
    }

    const messages = await Message.find(
      getMessageQuery({}, req.query.lastMessageId),
    )
      .sort({ _id: -1 })
      .populate({path: "sender", select: "name" })
      .populate({path: "receiver", select: "name" })
      .populate({path: "commodity", select: "title" })
      .limit(limit)
      .select("sender receiver senderModel receiverModel text attachments isRead createdAt commodity conversationId")
      .lean();

      const responseData = {
      messages,
        nextCursor:
          messages.length > 0
            ? messages[messages.length - 1]._id
            : null,
        hasMore: messages.length === limit,
    }

    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    );
    
    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = getMessageRouter