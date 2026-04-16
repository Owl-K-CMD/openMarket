import React from 'react'
import wishListService from '../services/wishListService'
import { ClientAuthContext } from "../context/clientAuthContext";
import { Button, Typography,  Box } from "@mui/material";

const DeleteWishList = ({wishListId, setWishLists}) => {
  const { client } = React.useContext(ClientAuthContext)

  const handleDeleteWishList = async() => {
    try{
      if(!client){
        alert('Login first')
        return
      }
      await wishListService.deleteWishList(wishListId)
      setWishLists(prev => prev.filter(wishList => wishList.id !== wishListId))
    } catch(err) {
    console.log('Delete wish list failed:', err)
    alert('Delete wish list failed, Try again later')
      }
  }

  return (
    <Button onClick={handleDeleteWishList} color="error">
      Remove from Wish List
    </Button>
  )
}

export default DeleteWishList