const { Server } = require("socket.io");
const Message = require("./models/message");
const { socketLimiter } = require("./middleware/socketLimiter");
const redisClient = require("./utils/redis");

module.exports = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  const onlineUsers = new Map();

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("userOnline", async ({ userId }) => {

      const allowed = await socketLimiter(`userOnline:${socket.id}`, 30, 60);

      if (!allowed) {
        return socket.emit("error", { message: "Too many online status updates" });
      }
      onlineUsers.set(userId, socket.id);

      console.log("ONLINE USERS:", onlineUsers);

      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });

    socket.on("joinConversation", async (conversationId) => {

    const allowed = await socketLimiter(`joinConversation:${socket.id}`, 30, 60);
    console.log("RATE LIMIT RESULT for joinConversation:", allowed);

    if (!allowed) {
      console.log(
  "Emitting:",
  conversationId
);
      return socket.emit("error", { message: "Too many join attempts" });
    }
      if (!conversationId) return;
      socket.join(conversationId);
      console.log(`Socket ${socket.id} joined ${conversationId}`);
    });

    socket.on("sendMessage", async (data) => {
      try {
        const allowed = await socketLimiter( `sendMessage:${data.sender}`, 30, 60, );
        console.log("RATE LIMIT RESULT:", allowed);

        if (!allowed) {
          return socket.emit("error", { message: "Too many messages" });
        }
        const {
          sender,
          senderModel,
          receiver,
          receiverModel,
          text,
          attachments,
          conversationId,
          commodity,
        } = data;

        if (
          !sender ||
          !senderModel ||
          !receiver ||
          !receiverModel ||
          !text ||
          !conversationId
        ) {
          console.error("Missing required fields in sendMessage data:", data);
          return;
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
//console.log("Saving message...");
        const savedMessage = await newMessage.save();
            const keys = await redisClient.keys(`messages:conversation:${conversationId}:*`);
        
            if (keys.length > 0) {
              await redisClient.del(keys);
              console.log(`Cache invalidated for conversation ${conversationId}`);
            }
       // console.log("Saved:", savedMessage);

        const populatedMessage = await Message.findById(savedMessage._id)
          .populate("sender", "name")
          .populate("receiver", "name")
          .populate("commodity", "title");

          console.log("Emitting to room:", conversationId, populatedMessage.text);

        io.to(conversationId).emit("receiveMessage", populatedMessage);

        const receiverSocket = onlineUsers.get(receiver);
        if (receiverSocket) {
          io.to(receiverSocket).emit("receiveMessage", populatedMessage);
        }

        const senderSocket = onlineUsers.get(sender);

        if (receiverSocket) {
          io.to(receiverSocket).emit("unreadUpdate", {
            conversationId,
            count: 1,
          });
        }
        if (senderSocket) {
          io.to(senderSocket).emit("unreadUpdate", {
            conversationId,
            count: 0,
          });
        }
      } catch (err) {
        console.error("Socket sendMessage error:", err.message);
      }
    });

    socket.on("markAsRead", async ({ conversationId, userId }) => {
      try {

      const allowed = await socketLimiter( `markAsRead:${userId}`, 30, 60,);

      if (!allowed) {
        return socket.emit("error", { message: "Too many read updates" });
      } 

      await Message.updateMany(
        { conversationId, receiver: userId, isRead: false },
        { $set: { isRead: true } },
      );

      io.to(conversationId).emit("messagesRead", { conversationId });

    } catch (err) {
      console.error("Socket markAsRead error:", err.message);
    }
    })

    socket.on("typing", async (conversationId) => {
      const allowed = await socketLimiter(`typing:${socket.id}`, 60, 60);

      if (!allowed) {
        return;
      }

      socket.to(conversationId).emit("typing");
    });

    socket.on("stopTyping", (conversationId) => {
      socket.to(conversationId).emit("stopTyping");
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);

      for (let [userId, id] of onlineUsers) {
        if (id === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }

      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });
  });
};
