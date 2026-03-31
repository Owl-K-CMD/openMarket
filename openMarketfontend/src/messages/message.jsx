import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { ClientAuthContext } from "../context/clientAuthContext";
import messageService from "../services/messageService";
import commodityService from "../services/commoditiesServices";
import SendMessage from "./sendMessage";
import { useParams } from "react-router-dom";

const Message = () => {
  const { client } = React.useContext(ClientAuthContext);
  const [messages, setMessages] = React.useState([])
  const [ vendorId, setVendorId ] = React.useState(null)
  const { commodityId } = useParams()
  
  React.useEffect(() => {
    const fetchMessages = async () => {
      try {
        if (client) {
        //console.log('Fetching messages for client ID:', client.id)
          const messages = await messageService.getMessagesByClientId(client.id)
          setMessages(messages)
          //console.log('Fetched messages:', messages)
        }
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }
    fetchMessages()
  }, [client])

  React.useEffect(() => {
    const fetchCommodity = async () => {
      try {
        const data = await commodityService.getCommodityById(commodityId)
        console.log('Fetched commodity.vendor:', data.vendor)
        console.log('Fetched commodity:', commodityId)
        setVendorId(data.vendor)

      } catch (error) {
        console.error('Error fetching commodity:', error)
      }
    }
    if (commodityId) fetchCommodity()
  }, [commodityId])

  return (
    <Box>
      <Typography variant="h4">Your Messages</Typography>
      {messages.length === 0 ? (
        <Typography>No messages found.</Typography>
      ) : (
        messages.map(message => (
          <Box key={message.id} sx={{ border: 1, borderColor: 'grey.300', borderRadius: 2, p: 2, mb: 2 }}>
            <Typography variant="subtitle2">From: {message.sender} - to: {message.receiver} </Typography>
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