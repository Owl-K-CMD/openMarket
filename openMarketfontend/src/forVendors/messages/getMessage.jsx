import React from 'react'
import { Box, Typography } from '@mui/material'
import { VendorAuthContext } from '../../context/vendorAuthContext'
import messageService from '../../services/messageService'
import { useParams } from 'react-router-dom'
import SendMessage from './sendMessage'
import { socket } from '../../socket'
import { useUnread } from '../../context/unReadedMessageContext'

const GetMessage = () => {
  const { vendor } = React.useContext(VendorAuthContext)
  const [messages, setMessages] = React.useState([])
  const { clientId, commodityId } = useParams()
  const { setUnreadCounts } = useUnread();

  const conversationId = React.useMemo(() => {
    if (!vendor || !clientId) return null;
    return `${clientId}_${vendor.id}`;
  }, [clientId, vendor ]);

  console.log("GetMessage conversationId:", conversationId);

  React.useEffect(() => {
    if (conversationId) {
      socket.emit("joinConversation", conversationId)
      console.log("Joined conversation:", conversationId);
    }
  }, [conversationId])
  
  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.conversationId === conversationId) {
        setMessages(prev => [...prev, msg])

        setUnreadCounts(prev => ({
          ...prev,
          [conversationId]: 0
        }));
      }
    })
  
    return () => socket.off("receiveMessage")
  }, [conversationId, setUnreadCounts])

  React.useEffect(() => {
    const fetchMessages = async () => {
      try {
        if (!conversationId) return
        const data = await messageService.getMessagesByConversationId(conversationId)
        setMessages(data)
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }

    fetchMessages()
  }, [conversationId]) 

  return (
    <Box>
      {!conversationId ? (
        <Typography>Select a conversation</Typography>
      ) : messages.length === 0 ? (
        <Typography>No messages found.</Typography>
      ) : (
        messages.map(message => (
          <Box
            key={message._id || message.id}
            sx={{ border: 1, borderColor: 'grey.300', borderRadius: 2, p: 2, mb: 2 }}
          >
            <Typography variant="subtitle2">
              From: {message.sender?.name} → To: {message.receiver?.name}
            </Typography>
            <Typography>{message.text}</Typography>
            <Typography variant="caption">
              {new Date(message.createdAt || message.timestamp).toLocaleString()}
            </Typography>
          </Box>
        ))
      )}

      {conversationId && (
        <SendMessage
          receiver={clientId}
          commodityId={commodityId}
          conversationId={conversationId}
        />
      )}
    </Box>
  )
}

export default GetMessage
