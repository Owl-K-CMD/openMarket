import React, {useContext} from 'react'
import { ClientAuthContext } from "../context/clientAuthContext";
import orderService from '../services/ordersService'
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useNavigate } from 'react-router-dom';

const MyOrders = () => {
  const [myOrders, setMyOrders] = React.useState([]);
  const { client } = useContext(ClientAuthContext);
  const navigate = useNavigate();

  React.useEffect(() => {
    const fetchedOrders = async () => {
      try {
        if(client){
        const response = await orderService.getOrdersByClient(client.id);
        setMyOrders(response.data);
        } else {
          navigate('/account/');
        }
      } catch (err) {
        console.error(err);
      }
    };

    //if (client?.id) fetchedOrders();
    fetchedOrders();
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
