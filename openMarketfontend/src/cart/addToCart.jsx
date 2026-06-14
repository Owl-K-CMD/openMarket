import React, { useContext } from "react";
import { ClientAuthContext } from "../context/clientAuthContext";
import cartService from "../services/cartService";
import Button from "@mui/material/Button";
import {addToCartContactDetailStyle} from '../displayingCommodities'
import { useNavigate } from 'react-router-dom';

const AddToCartButton = ({ commodityId, unitPrice }) => {
  const { client } = useContext(ClientAuthContext);
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    try {
      if (!client) {
        navigate('/authanticate/');
        return;
      }

      const cartData = {
        clientId: client.id,
        commodityId: commodityId,
        unitPrice
      };

      const result = await cartService.addToCart(cartData);
      console.log("Added to cart:", result);

    } catch (err) {
      console.error("Add to cart failed", err);
      alert("Failed to add to cart");
    }
  };

  return(
    <Button variant="contained" onClick={handleAddToCart} sx={addToCartContactDetailStyle}>Add to Cart</Button>
  );
};
export default AddToCartButton;