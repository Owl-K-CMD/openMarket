import axios from 'axios'

const API_URL = `${import.meta.env.VITE_API_URL}/api/messages`

const getMessagesByConversationId = async (
  conversationId,
  lastMessageId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(`${API_URL}/getMessagesByConversation/${conversationId}`,{
      params: {
        lastMessageId,
        limit
      }
  })
    return {
      items: response.data.messages,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    }
  } catch (error) {
    console.error('Error fetching messages by conversation ID:', error)
    throw error
  }
}

const getMessagesByClientId = async (
  clientId,
  lastMessageId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(`${API_URL}/getMessageByClient/${clientId}`, {
      params: {
        lastMessageId,
        limit
      }
    })
    return {
      items: response.data.messages,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    }
  } catch (error) {
    console.error('Error fetching messages by client ID:', error)
    throw error
  }
}

const getMessagesByVendorId = async (
  vendorId,
  lastMessageId = null,
  limit = 20
) => {
  try {
    const response = await axios.get(`${API_URL}/getMessageByVendor/${vendorId}`, {
      params: {
        lastMessageId,
        limit
      }
    })
    return {
      items: response.data.messages,
      nextCursor: response.data.nextCursor,
      hasMore: response.data.hasMore,
    }
  } catch (error) {
    console.error('Error fetching messages by vendor ID:', error)
    throw error
  }
}

const getUnreadCounts = async (id, model) => {
  const res = await axios.get(`${API_URL}/unreadCounts/${id}/${model}`);
  return res.data;
};

const sendMessage = async (messageData) => {
  try {
    const response = await axios.post(`${API_URL}/sendMessage`, messageData)
    return response.data
  } catch (error) {
    console.error('Error sending message:', error)
    throw error
  }
}

const messageService = {
  getMessagesByConversationId,
  getMessagesByClientId,
  getMessagesByVendorId,
  sendMessage,
  getUnreadCounts
}

export default messageService