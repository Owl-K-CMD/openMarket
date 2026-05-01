import React from "react";
import { Box, Typography } from "@mui/material";
import { VendorAuthContext } from "../../context/vendorAuthContext";
import messageService from "../../services/messageService";
import { useParams } from "react-router-dom";
import SendMessage from "./sendMessage";
import { socket } from "../../socket";
import { useUnread } from "../../context/unReadedMessageContext";

const GetMessage = () => {
  const { vendor } = React.useContext(VendorAuthContext);
  const [messages, setMessages] = React.useState([]);
  const { clientId, commodityId } = useParams();
  const { setUnreadCounts } = useUnread();

  const conversationId = React.useMemo(() => {
    if (!vendor || !clientId) return null;
    return `${clientId}_${vendor.id}`;
  }, [clientId, vendor]);

  console.log("GetMessage conversationId:", conversationId);

  React.useEffect(() => {
    if (conversationId) {
      socket.emit("joinConversation", conversationId);
      console.log("Joined conversation:", conversationId);
    }
  }, [conversationId]);

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.conversationId === conversationId) {
        setMessages((prev) => [...prev, msg]);

        setUnreadCounts((prev) => ({
          ...prev,
          [conversationId]: 0,
        }));
      }
    });

    return () => socket.off("receiveMessage");
  }, [conversationId, setUnreadCounts]);

  React.useEffect(() => {
    const fetchMessages = async () => {
      try {
        if (!conversationId) return;
        const data =
          await messageService.getMessagesByConversationId(conversationId);
        setMessages(data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [conversationId]);

  const messageSenderModelIsClientStyle = {
    backgroundColor: "rgba(10, 20, 12, 0.6)",
    alignSelf: "flex-end",
    borderRadius: "16px 16px 0 16px",
    width: "70%",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
    p: 1,
    mb: "8px",
    right: 0,
  };

  const messageSenderModelIsVendorStyle = {
    backgroundColor: "rgba(13, 20, 20, 0.6)",
    alignSelf: "flex-start",
    borderRadius: "16px 16px 16px 0",
    width: "70%",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
    p: 1,
    mb: "8px",
  };

  return (
    <Box
      component="div"
      sx={{
        maxWidth: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
          maxHeight: "70vh",
        }}
      >
        {!conversationId ? (
          <Typography>Select a conversation</Typography>
        ) : messages.length === 0 ? (
          <Typography>No messages found.</Typography>
        ) : (
          messages.map((message) => {
            return (
              <Box
                key={message._id || message.id}
                sx={
                  message.senderModel === "Client"
                    ? messageSenderModelIsClientStyle
                    : messageSenderModelIsVendorStyle
                }
              >
                <Typography
                  variant="subtitle2"
                  sx={{ color: "rgb(118, 185, 154)" }}
                >
                  {message.sender?.name}
                </Typography>
                <Typography sx={{ py: 1, whiteSpace: "nolmal" }}>
                  {message.text}
                </Typography>
                <Typography variant="caption" sx={{ color: "rgb(90, 90, 90)" }}>
                  {new Date(
                    message.createdAt || message.timestamp,
                  ).toLocaleString()}
                </Typography>
              </Box>
            );
          })
        )}
      </Box>
      <Box sx={{ width: "100%" }}>
        {conversationId && (
          <SendMessage
            receiver={clientId}
            commodityId={commodityId}
            conversationId={conversationId}
          />
        )}
      </Box>
    </Box>
  );
};

export default GetMessage;
