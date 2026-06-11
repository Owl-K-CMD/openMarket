import React from 'react'
import wishListService from '../services/wishListService'
import { ClientAuthContext } from "../context/clientAuthContext";
import { Button, Typography,  Box } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";

const DeleteWishList = ({wishListId, setWishLists}) => {
  const queryClient = useQueryClient();
  const { client } = React.useContext(ClientAuthContext)

  const handleDeleteWishList = async() => {
    try{
      if(!client){
        alert('Login first')
        return
      }
      await wishListService.deleteWishList(wishListId)
        //queryClient.invalidateQueries({
        //queryKey: ["wishList", client.id],
      //});

            queryClient.setQueryData(
        ["wishList", client.id],
        (oldData) =>
          oldData?.filter(
            (wishList) => wishList._id !== wishListId
          ) || []
      );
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