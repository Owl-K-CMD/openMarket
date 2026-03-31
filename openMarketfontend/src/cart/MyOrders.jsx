import React, {useContext} from 'react'
import { ClientAuthContext } from "../context/clientAuthContext";
import orderService from '../services/ordersService'
import { Box, Typography, Button } from "@mui/material";

const MyOrders = () => {
  const [myOrders, setMyOrders] = React.useState([]);
  const { client } = useContext(ClientAuthContext);

  React.useEffect(() => {
    const fetchedOrders = async () => {
      try {
        const response = await orderService.getOrdersByClient(client.id);
        setMyOrders(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (client?.id) fetchedOrders();
  }, [client]);

  return (
    <Box>
      {myOrders.length === 0 ? (
        <Typography>No order found</Typography>
      ) : (
        myOrders.map(order => (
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
export default MyOrders
