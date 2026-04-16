import React, { use } from 'react'
import { useParams, useNavigate } from "react-router-dom";
import commodityService from '../services/commoditiesServices'
import { Button, Typography, TextField, Box, MenuItem } from '@mui/material'

const AddDiscount = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [discount, setDiscount] = React.useState({
    type: '',
    value: '',
    validUntil: ''
  })

  const [commodity, setCommodity] = React.useState(null);

  React.useEffect(() => {
    const fetchCommodity = async () => {
      console.log('Selected commodity Id', id)
      const commodity = await commodityService.getCommodityById(id);
      setCommodity(commodity);

      // preload existing discount (if any)
      if (commodity.discount) {
        setDiscount(commodity.discount);
      }
    };

    fetchCommodity();
  }, [id]);

  const handleChange = (e) => {
    setDiscount({
      ...discount,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await commodityService.updateCommodity(id, {
        discount
      });

      alert("Discount applied successfully");
      navigate("/become-seller/product");
    } catch (err) {
      console.error(err);
      alert("Failed to apply discount");
    }
  };

  if (!commodity) return <p>Loading...</p>;

  return (
    <Box sx={{ maxWidth: 500, margin: "auto", mt: 4 }}>
      <Typography variant="h5">
        Add Discount to {commodity.title}
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          select
          fullWidth
          label="Discount Type"
          name="type"
          value={discount.type}
          onChange={handleChange}
          margin="normal"
        >
          <MenuItem value="percentage">Percentage (%)</MenuItem>
          <MenuItem value="fixed">Fixed Amount</MenuItem>
        </TextField>

        <TextField
          fullWidth
          label="Discount Value"
          name="value"
          type="number"
          value={discount.value}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Valid Until"
          name="validUntil"
          type="date"
          value={discount.validUntil}
          onChange={handleChange}
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Apply Discount
        </Button>
      </form>
    </Box>
  );
}

export default AddDiscount