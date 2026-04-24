import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { ClientAuthContext } from "../context/clientAuthContext";
import messageService from "../services/messageService";
import commodityService from "../services/commoditiesServices";
import SendMessage from "./sendMessage";
import { useParams } from "react-router-dom";
import { socket } from "../socket";

const Message = () => {
  const { client } = React.useContext(ClientAuthContext);

  const [messages, setMessages] = React.useState([]);
  const [vendorId, setVendorId] = React.useState(null);
  const { commodityId, vendorId: vendorIdFromParams } = useParams();

  const conversationId = client && vendorId ? `${client.id}_${vendorId}` : null;

  React.useEffect(() => {
    if (conversationId) {
      socket.emit("joinConversation", conversationId);
    }
  }, [conversationId]);

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.conversationId === conversationId) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => socket.off("receiveMessage");
  }, [conversationId]);

  React.useEffect(() => {
    if (vendorIdFromParams) {
      setVendorId(vendorIdFromParams);
    }
  }, [vendorIdFromParams]);

  React.useEffect(() => {
    const fetchCommodity = async () => {
      try {
        const data = await commodityService.getCommodityById(commodityId);
        setVendorId(data.vendor);
      } catch (error) {
        console.error("Error fetching commodity:", error);
      }
    };

    if (commodityId) fetchCommodity();
  }, [commodityId]);

  React.useEffect(() => {
    const fetchMessages = async () => {
      try {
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
    backgroundColor: "rgba(200, 200, 250, 0.6)",
    alignItems: "flex-end",
    alignSelf: "flex-end",
    borderRadius: "16px 16px 0 16px",
    maxWidth: "70%",
    padding: "8px",
    marginBottom: "8px",
    right: 0,
  };

  const messageSenderModelIsVendorStyle = {
    backgroundColor: "rgba(200, 250, 200, 0.6)",
    alignSelf: "flex-start",
    borderRadius: "16px 16px 16px 0",
    maxWidth: "70%",
    padding: "8px",
    marginBottom: "8px",
  };

  return (
    <Box component="div" sx={{ border: 1, width: { xs: "100%", md: "50%" } }}>
      <Box
        sx={{
          border: 1,
          p: 2,
          flex: 1,
          borderRadius: 2,
          backgroundColor: "background.paper",
          borderColor: "grey.300",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          height: "80vh",
        }}
      >
        {messages.length === 0 ? (
          <Typography>No messages found.</Typography>
        ) : (
          messages.map((message) => (
            <Box
              key={message.id}
              sx={
                message.senderModel === "Client"
                  ? messageSenderModelIsClientStyle
                  : messageSenderModelIsVendorStyle
              }
            >
              <Typography variant="subtitle2" color="primary" sx={{}}>
                {message.sender.name}{" "}
              </Typography>
              <Typography variant="body1" sx={{}}>
                {message.text}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {message.date}
              </Typography>
              <Typography
                variant="caption"
                color="textSecondary"
                sx={{ pl: 1 }}
              >
                {message.time}
              </Typography>
            </Box>
          ))
        )}
      </Box>
      <Box>
        <SendMessage vendorId={vendorId} commodityId={commodityId} />
      </Box>
    </Box>
  );
};

export default Message;
