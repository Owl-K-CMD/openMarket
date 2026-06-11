import axios from 'axios'

const API_URL = `${import.meta.env.VITE_API_URL}/api/cart`
const API_URL_CHECKOUT = `${import.meta.env.VITE_API_URL}/api/checkout`

const getCartByClient = async(client) => {
  try{
  const  response = await axios.get(`${API_URL}/getCartByClient/${client}` )
  return response.data
} catch(err){
  console.error('Error fetching cart', err)
  throw err;
}}

const getCartByVendor = async(vendor) => {
  try{
  const  response = await axios.get(`${API_URL}/getCartByVendor/${vendor}` )
  return response.data
} catch(err){
  console.error('Error fetching cart', err)
  throw err;
}}

const addToCart = async (cartData) => {
  try {
    const response = await axios.post(
      `${API_URL}/addToCart`,
      cartData,
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    return response.data;
  } catch (err) {
    console.error('Error adding to cart', err);
    throw err;
  }
};

const checkout = async (payload) => {
  const response = await axios.post(`${API_URL_CHECKOUT}/checkout`, payload);
  return response.data;
};

const deleteCart = async(id) => {
  const response = await axios.delete(`${API_URL}/deleteById/${id}`,)
  return response

  }
export default { getCartByClient, addToCart, getCartByVendor, checkout, deleteCart }