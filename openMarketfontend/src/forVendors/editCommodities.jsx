import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography } from "@mui/material";
import commoditiesService from "../services/commoditiesServices";
import { VendorAuthContext } from "../context/vendorAuthContext";

const EditCommodity = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {vendor} = React.useContext(VendorAuthContext);
  const [form, setForm] = useState({
    name: "",
    unitPrice: "",
    description: "",
    category: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommodity = async () => {
      try {
        const data = await commoditiesService.getCommodityById(id);
        setForm(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCommodity();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Submitting id and formwith data:", id, form);
      await commoditiesService.updateCommodity(id, form);

      alert("Commodity updated successfully");
      navigate("/become-seller/product");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Box sx={{ maxWidth: 500, margin: "auto", mt: 4 }}>
      <Typography variant="h5">Edit Commodity</Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Price"
          name="unitPrice"
          value={form.price}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={3}
        />

        <TextField
          fullWidth
          label="Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Image URL"
          name="image"
          value={form.image}
          onChange={handleChange}
          margin="normal"
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Update Commodity
        </Button>
      </form>
    </Box>
  );
};

export default EditCommodity;