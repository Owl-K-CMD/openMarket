import React, {useContext} from 'react'
import { TextField, Box, Typography, Grid, Button } from '@mui/material'
import { ClientAuthContext } from '../context/clientAuthContext'
import messageService from '../services/messageService'


const SendMessage = ({vendorId, commodityId}) => {
  const { client } = useContext(ClientAuthContext)
  const [text, setText] = React.useState('')
  const [messageData, setMessageData] = React.useState({
    senderId: client ? client.id : null,
    recipientId: vendorId,
    content: ''
  })

    React.useEffect(() => {
    if (vendorId) {
      setMessageData(prev => ({
        ...prev,
        recipientId: vendorId
      }))
    }
  }, [vendorId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setMessageData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        sender: client.id,
        senderModel: "Client",

        receiver: vendorId,
        receiverModel: "Vendor",

        text: text,
        attachments: [],

        conversationId: `${client.id}_${vendorId}`,
        commodity: commodityId
      }

      const response = await messageService.sendMessage(payload)

      console.log("Message sent:", response)
      setText('')
    } catch (error) {
      console.error(error)
      if (error.response && error.response.data && error.response.data.message) {
        console.log("Error message from server:", error.response.data.message)
      }
    }
  }
  return (
    <Box>
      <Typography variant="h4">Send a Message</Typography>
      <form onSubmit={handleSubmit}>
  <TextField
    label="Type your message..."
    value={text}
    onChange={(e) => setText(e.target.value)}
    fullWidth
    multiline
    rows={3}
  />

  <Button type="submit" variant="contained">
    Send
  </Button>
</form>
    </Box>
  )
}

export default SendMessage