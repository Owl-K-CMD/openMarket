import axios from 'axios'

const API_URL = `${import.meta.env.VITE_API_URL}/api/wishList`

const getWishListByClient = async(clientId) => {
  try{
    const response = await axios.get(`${API_URL}/gettingWishListByClient/${clientId}`)
    return response.data
  }catch (err) {
    console.error('Error getting wish list by client')
    throw err
  }
}

const getWishListByVendor = async (vendorId) =>{
  try{
    const response= await axios.get(`${API_URL}/getWishListByVendor/${vendorId}`)
    return response
  } catch (err) {
    console.error('Error getting wish list by vendor')
    throw err
  }
}
const postWishList = async(wishListData) => {
  try{
    const response = await axios.post(`${API_URL}/postWishList`, wishListData,
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    )
    return response.data
  } catch(err){
    console.error('Error maing wish list', err);
    throw err;
  }
} 

const deleteWishList = async(wishListId)=> {
  try{
    const response = await axios.delete(`${API_URL}/deleteWishList/${wishListId}`)
    return response
  } catch(err) {
    console.error('Error deleting wish List')
    throw err
  }
}
export default {postWishList, getWishListByClient, getWishListByVendor, deleteWishList}