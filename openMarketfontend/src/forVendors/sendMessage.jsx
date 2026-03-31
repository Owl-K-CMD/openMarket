import React from 'react'
import { TextField, Box, Typography, Grid, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { VendorAuthContext } from '../context/vendorAuthContext'
import messageService from '../services/messageService'
import commodityService from '../services/commoditiesServices'
import { useParams } from 'react-router-dom'

const SendMessage = ({receiverId}) => {
  const { vendor } = React.useContext(VendorAuthContext)
  const [text, setText] = React.useState('')

const messageData = {
  sender: vendor ? vendor.id : null,
  senderModel: "Vendor",

  receiver: receiverId,
  receiverModel: "Client",

  text: text,
  attachments: [],

  conversationId: `${vendor.id}_${receiverId}`
}

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await messageService.sendMessage(messageData)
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
      <Typography variant="h6">Send a Message</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          fullWidth
          multiline
          rows={4}
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </form>
    </Box>
  )
}

export default SendMessage