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
  
  const [messages, setMessages] = React.useState([])
  const [ vendorId, setVendorId ] = React.useState(null)
  const { commodityId, vendorId: vendorIdFromParams } = useParams();

/*const conversationId =
  client && vendorId ? commodityId
      ? [client.id, vendorId, commodityId].join("_")
      : [client.id, vendorId].join("_")
    : null;*/

    const conversationId =
  client && vendorId
    ? `${client.id}_${vendorId}`
    : null;

React.useEffect(() => {
  if (conversationId) {
    socket.emit("joinConversation", conversationId)
  }
}, [conversationId])

React.useEffect(() => {
  socket.on("receiveMessage", (msg) => {
    if (msg.conversationId === conversationId) {
      setMessages(prev => [...prev, msg])
    }
  })

  return () => socket.off("receiveMessage")
}, [conversationId])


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
        const data = await messageService.getMessagesByConversationId(conversationId)
        setMessages(data)
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }
    fetchMessages()
  }, [conversationId])

  return (
    <Box sx={{ border: 1, borderColor: 'grey.300',  overflowY: 'auto' }}>
      <Typography variant="h4"> </Typography>
      {messages.length === 0 ? (
        <Typography>No messages found.</Typography>
      ) : (
        messages.map(message => (
          <Box key={message.id} sx={{ backgroundColor: 'rgba(230, 230, 230, 0.5)', borderRadius: 2, p: 2, mb: 2 }}>
            <Typography variant="subtitle2">From: {message.sender.name} - to: {message.receiver.name} </Typography>
            <Typography variant="body1">{message.text}</Typography>
            <Typography variant="caption" color="textSecondary">{message.date}</Typography>
          </Box>
        ))
      )}
      <SendMessage vendorId={vendorId} commodityId={commodityId}/>
    </Box>
  )
};

export default Message