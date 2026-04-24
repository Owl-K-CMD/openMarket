import React, { useContext } from "react";
import { ClientAuthContext } from "../context/clientAuthContext";
import wishListService from "../services/wishListService";
import Button from "@mui/material/Button";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const MakeWishList = ({commodityId, vendorId}) => {
  const { client } = useContext(ClientAuthContext);

  const handleMakeWishList = async(e) => {
    e.stopPropagation()
    e.preventDefault()
    try{
      if(!client){
        alert("Please login first");
        return;
      }

      const wishListData = {
        client : client.id,
        commodity: commodityId,
        vendor: vendorId
      }
      const data = await wishListService.postWishList(wishListData)
      console.log('Made wish list:', data)
  } catch (err) {
    console.log('make wish list failed:', err)
    alert('Make wish list failed, Try again later')
  }
  }

  return (
    <Button onClick={handleMakeWishList} sx={{position: 'absolute', color: 'red', }}>
      <FavoriteBorderIcon
        sx={{background: 'linear-gradient(to right, rgba(200, 220, 250, 0.4), rgba(250, 250, 250, 0.5))', borderRadius: '25%',
        }}/></Button>
  )
}

export default MakeWishList