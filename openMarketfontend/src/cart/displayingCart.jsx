import React, { useContext, useEffect, useState } from 'react';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import cartService from '../services/cartService';
import DeleteCart from './deleteCart'
import { ClientAuthContext } from "../context/clientAuthContext";
import { useNavigate } from 'react-router-dom';

const DisplayingCart = () => {
  const { client } = useContext(ClientAuthContext);
  const [cartData, setCartData] = useState([]);
  const [loading, setLoading] = useState(false);

        const navigate = useNavigate();
      
  const fetchCart = async () => {
    try {
      if (client) {
      const data = await cartService.getCartByClient(client.id);
      setCartData(data);
      console.log('Cart item :', data)
      } else {
        navigate('/account/');
      }

    } catch (err) {
      console.error('Error getting cart', err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [client]);

  const proceedToCheckout = async () => {
    try {
      if (!client?.id) {
        alert("Please login first");
        return;
      }

      setLoading(true);

      await cartService.checkout(client.id);

      alert("Order placed successfully!");

      await fetchCart();

    } catch (err) {
      console.error("Checkout failed", err);
      alert("Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = cartData.reduce(
    (sum, item) => sum + (item.unitPrice || item.price * item.count),
    0
  );

  return (
    <Box>
      {cartData.length === 0 ? (
        <Typography>No items in cart</Typography>
      ) : (
        <>
          {cartData.map(cart => (
            <Box key={cart.id}>
              <Typography>
                {cart.commodity?.title || cart.commodity?.name}
                {" — Qty: "}{cart.count}
                {" — Price: "}{cart.price || cart.unitPrice}
              </Typography>
              <DeleteCart id={cart.id} setCartData={setCartData}/>
            </Box>
          ))}

          <Typography sx={{ mt: 2, fontWeight: "bold" }}>
            Total: {totalPrice}
          </Typography>

          <Button
            variant='contained'
            onClick={proceedToCheckout}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {loading ? "Processing..." : "Proceed To Checkout"}
          </Button>
        </>
      )}
    </Box>
  );
};

export default DisplayingCart;