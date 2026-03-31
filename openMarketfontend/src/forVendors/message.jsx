import React from 'react'
import { Box, Typography, Grid, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { VendorAuthContext } from '../context/vendorAuthContext'
import messageService from '../services/messageService'
import { useParams } from 'react-router-dom'
import SendMessage from './sendMessage'

const Message = () => {
  const { vendor } = React.useContext(VendorAuthContext)
  const [messages, setMessages] = React.useState([])
  const { commodityId } = useParams()
  
  React.useEffect(() => {
    const fetchMessages = async () => {
      try {
        const messages = await messageService.getMessagesByVendorId(vendor.id)
        setMessages(messages)
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }
    if (vendor) fetchMessages()
    }, [vendor])

  return (
    <Box>
      <Typography variant="h4">Your Messages</Typography>
      {messages.length === 0 ? (
        <Typography>No messages found.</Typography>
      ) : (
        messages.map(message => (
          <>
          <Box key={message.id} sx={{ border: 1, borderColor: 'grey.300', borderRadius: 2, p: 2, mb: 2 }}>
            <Typography variant="subtitle2">From: {message.sender} - to: {message.receiver} </Typography>
            <Typography variant="body1">{message.text}</Typography>
            <Typography variant="caption" color="textSecondary">{message.date}</Typography>
            <Typography variant="subtitle2">From: {message.senderId}</Typography>
            <Typography variant="body1">{message.content}</Typography>
            <Typography variant="caption" color="textSecondary">{new Date(message.timestamp).toLocaleString()}</Typography>
          </Box>
      <SendMessage receiver={message.sender} commodityId={commodityId}/>
      </>
        ))
      )}
    </Box>
  )
}

export default Message