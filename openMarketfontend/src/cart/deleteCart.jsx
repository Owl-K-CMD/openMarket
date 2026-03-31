import cartService from '../services/cartService'
import { Button } from "@mui/material";

const DeleteCart = ({ id, setCartData }) => {
  const handleDelete = async () => {
    try {
      await cartService.deleteCart(id);

      setCartData(prev =>
        prev.filter(item => item.id !== id)
      );

    } catch (err) {
      console.error('Error deleting cart:', err);
    }
  };

  return (
    <Button onClick={handleDelete}>delete</Button>
  );
};

export default DeleteCart