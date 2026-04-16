import axios from 'axios'

const API_URL = `${import.meta.env.VITE_API_URL}/api/orders`

const getOrdersByClient = async(client) => {
  try {
    const response = await axios.get(`${API_URL}/getOrderByClient/${client}`)

    return response
  } catch(err) {
  console.error('Error fetching cart', err)
  throw err;
  }
}

const getOrdersByVendor = async(vendor) => {
  try {
    const response = await axios.get(`${API_URL}/getOrderByVendor/${vendor}`)

    return response
  } catch(err) {
  console.error('Error fetching order', err)
  throw err;
  }
}

export default {getOrdersByClient, getOrdersByVendor }