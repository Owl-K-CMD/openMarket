import React, { useContext, useEffect, useState } from 'react';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import cartService from '../services/cartService';
import DeleteCart from './deleteCart'
import { ClientAuthContext } from "../context/clientAuthContext";
import { useNavigate } from 'react-router-dom';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';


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
        navigate('/authanticate/');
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

    console.log("CLIENT:", client)
    const res = await cartService.checkout({
      clientId: client.id,
      email: client.email,
      name: client.name
    });

    const config = {
      public_key: "FLWPUBK_TEST-1b36f13fd0cee1f9a1c822595d6c3a97-X",
      tx_ref: res.tx_ref,
      amount: res.amount,
      currency: "RWF",
      customer: {
        email: client.email,
        name: client.name,
      },
      customizations: {
        title: "Open Market",
      },
    };
  const handleFlutterPayment = useFlutterwave(config);

    handleFlutterPayment({
      callback: (response) => {
        console.log(response);
        closePaymentModal();
      },
      onClose: () => {},
    });


  } catch (err) {
    console.error("Checkout failed", err);
    alert("Checkout failed");

    if(err.response) {
      console.log("Server response:", err.response.data);
        alert(`Checkout failed: ${err.response.data.message || 'Unknown error'}`);
    } else {
      alert("network error! Please check your connection and try again.");
    }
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