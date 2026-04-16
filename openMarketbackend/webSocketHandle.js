const { Server } = require("socket.io");
const Message = require("./models/message");

module.exports = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });


  const onlineUsers = new Map();

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("userOnline", ({ userId }) => {
      onlineUsers.set(userId, socket.id);

      console.log("ONLINE USERS:", onlineUsers);
      
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));

    });

    socket.on("joinConversation", (conversationId) => {
      if (!conversationId) return;
      socket.join(conversationId);
      console.log(`Socket ${socket.id} joined ${conversationId}`);
    });

socket.on("sendMessage", async (data) => {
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
    } = data;

    if (!sender || !senderModel || !receiver || !receiverModel || !text || !conversationId) {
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

    const savedMessage = await newMessage.save();

    const populatedMessage = await Message.findById(savedMessage._id)
      .populate("sender", "name")
      .populate("receiver", "name")
      .populate("commodity", "title");

io.to(conversationId).emit("receiveMessage", populatedMessage);

const receiverSocket = onlineUsers.get(receiver);
if (receiverSocket) {
  io.to(receiverSocket).emit("receiveMessage", populatedMessage);
}

//io.to(receiver).emit("unreadUpdate", {
  //conversationId,
  //count: 1
//});
    
    const senderSocket = onlineUsers.get(sender);

    if (receiverSocket) {
      io.to(receiverSocket).emit("unreadUpdate", {
        conversationId,
        count: 1
      });
    }
    if (senderSocket) {
      io.to(senderSocket).emit("unreadUpdate", {
        conversationId,
        count: 0
      });
    }

  } catch (err) {
    console.error("Socket sendMessage error:", err.message);
  }
});


    socket.on("markAsRead", async ({ conversationId, userId }) => {
  await Message.updateMany(
    { conversationId, receiver: userId, isRead: false },
    { $set: { isRead: true } }
  );

  io.to(conversationId).emit("messagesRead", { conversationId });
});

    socket.on("typing", (conversationId) => {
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