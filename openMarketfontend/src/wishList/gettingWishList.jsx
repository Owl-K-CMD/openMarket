import React from 'react'
import wishListService from '../services/wishListService'
import { ClientAuthContext } from "../context/clientAuthContext";
import { Button, Typography,  Box } from "@mui/material";
import DeleteWishList from './deleteWishList'
import { useQuery } from "@tanstack/react-query";

const GettingWishList = () => {
  const { client } = React.useContext(ClientAuthContext)
  const fetchedWishList = async () => {
    try {
      if (!client) {
        alert("Login first");
        return [];
      }
      const response = await wishListService.getWishListByClient(client.id);
      return response;
    } catch (err) {
      console.log("fetch wish list failed:", err);
      throw new Error("Fetch wish list failed");
    }}

    const { data: wishLists, isLoading, error } = useQuery({
      queryKey: ["wishList", client?.id],
      queryFn: fetchedWishList,
      enabled: !!client,
      staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    });
  

  if (error) {
    return <Typography color={error} sx={{ p: 4 }}>Failed to load wish list. Please try again later.</Typography>;
  }

  return (
    <Box>
      {!wishLists? (
        <Typography>Wish List is empty</Typography>
          ) : (
            <Box>
            {wishLists.map(wishList => (
        <Box key={wishList._id} sx={{border: '1px solid gray', borderRadius: 2, p: 2, mb: 2}}>
          <Box component="img" sx={{width: 100}} src={wishList.commodity?.images[0]} alt={wishList.commodity?.title} /> 
          <Typography>{wishList.commodity?.title}</Typography>
          <Typography>{wishList.client.name}</Typography>
          <Typography>{wishList.vendorId?.name}</Typography>
          <DeleteWishList wishListId={wishList._id} />
        </Box>
        ))}
        </Box>
          )}
    </Box>
  )
}

export default GettingWishList