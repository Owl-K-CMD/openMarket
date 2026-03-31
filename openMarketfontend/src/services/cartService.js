import axios from 'axios'

const API_URL = 'http://localhost:3000/api/cart'
const API_URL_DELETE = 'http://localhost:3000/api/cart'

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

const checkout = async (clientId) => {
  const response = await axios.post(`${API_URL}/checkout`, {
    clientId
  });
  return response.data;
};

const deleteCart = async(id) => {
  const response = await axios.delete(`${API_URL_DELETE}/deleteById/${id}`,)
  return response

  }
export default { getCartByClient, addToCart, getCartByVendor, checkout, deleteCart }