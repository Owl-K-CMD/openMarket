import axios from 'axios'

const API_URL = `${import.meta.env.VITE_API_URL}/api/orders`
const API_URL_WALLET = `${import.meta.env.VITE_API_URL}/api/vendorWallet`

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

const getWallet = async(vendor) => {
  try {
    const response = await axios.get(`${API_URL_WALLET}/wallet?vendorId=${vendor}`)

    return response
  } catch(err) {
  console.error('Error fetching wallet', err)
  throw err;
  }
}


export default {getOrdersByClient, getOrdersByVendor, getWallet}