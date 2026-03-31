import React, { useContext } from "react";
import { ClientAuthContext } from "../context/clientAuthContext";
import cartService from "../services/cartService";
import { Button } from "@mui/material";

const AddToCartButton = ({ commodityId, unitPrice }) => {
  const { client } = useContext(ClientAuthContext);


  const handleAddToCart = async () => {
    try {
      if (!client) {
        alert("Please login first");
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
    <Button variant="contained" onClick={handleAddToCart}
      sx={{whiteSpace: 'nowrap', backgroundColor: "black", color: "white", 
      fontWeight: "bold", "&:hover": { backgroundColor: "rgb(230, 200, 228)" }}}>Add to Cart</Button>
  );
};
export default AddToCartButton;