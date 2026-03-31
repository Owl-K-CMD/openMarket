import React, { useContext, useEffect, useState } from 'react';
import { Box, Typography } from "@mui/material";
import orderService from '../services/ordersService';
import { VendorAuthContext } from '../context/vendorAuthContext';

const DisplayingOrder = () => {
  const { vendor } = useContext(VendorAuthContext);
  const [orderData, setOrderData] = useState([]);

  React.useEffect(() => {
    const fetchedOrders = async () => {
      try {
        console.log('vendor in licalstorage:', vendor.id)
        const response = await orderService.getOrdersByVendor(vendor.id);
        console.log('Available orders:',response.data)
        setOrderData(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (vendor?.id) fetchedOrders();
  }, [vendor]);


  return (
    <Box>
      {orderData.length === 0 ? (
        <Typography>No order sent</Typography>
      ) : (
              orderData.map(order => (
                <Box key={order._id}>
                  <Typography>Total: {order.totalAmount}</Typography>
      
                  {order.items.map(item => (
                    <Typography key={item._id}>
                      {item.commodity?.name || item.commodity?.title} - Qty: {item.quantity}
                    </Typography>
                  ))}
                </Box>
              ))
      )}
    </Box>
  );
};

export default DisplayingOrder;