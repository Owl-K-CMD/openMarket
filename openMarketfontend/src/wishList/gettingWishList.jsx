import React from 'react'
import wishListService from '../services/wishListService'
import { ClientAuthContext } from "../context/clientAuthContext";
import { Button, Typography,  Box } from "@mui/material";
import DeleteWishList from './deleteWishList'

const GettingWishList = () => {
  const { client } = React.useContext(ClientAuthContext)
  const [wishLists, setWishLists] = React.useState([])

  React.useEffect(() => {
    const fetchWishLists = async() => {
      try{
        if(!client){
          alert('Login first')
          return
        }
        const response = await wishListService.getWishListByClient(client.id)
        setWishLists(response)
      } catch(err) {
    console.log('make wish list failed:', err)
    alert('Make wish list failed, Try again later')
      }
    }

    fetchWishLists()
  }, [client])

  return (
    <Box>
      {wishLists.length === 0 ? (
        <Typography>Wish List is empty</Typography>
          ) : (
            <Box>
            {wishLists.map(wishList => (
        <Box key={wishList.id} sx={{border: '1px solid gray', borderRadius: 2, p: 2, mb: 2}}>
          <Box component="img" sx={{width: 100}} src={wishList.commodity?.images[0]} alt={wishList.commodity?.title} /> 
          <Typography>{wishList.commodity?.title}</Typography>
          <Typography>{wishList.client.name}</Typography>
          <Typography>{wishList.vendor.name}</Typography>
          <DeleteWishList wishListId={wishList.id} setWishLists={setWishLists}/>
        </Box>
        ))}
        </Box>
          )}
    </Box>
  )
}

export default GettingWishList