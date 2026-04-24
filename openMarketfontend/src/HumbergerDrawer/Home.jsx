import React from "react";
import { Link } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CategoriesAsNavigator from "../categoriesAsNavigator";
import Badge from "@mui/material/Badge";

export const LinkStyle = {
  textDecoration: "none",
  color: "black",
  fontSize: { xs: 10, md: 14 },
};
const HomeDrawer = ({ open, onClose }) => {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Typography variant="h6" sx={{ p: 2 }}>
        Categories
      </Typography>
      <Box onClick={onClose}>
        <CategoriesAsNavigator />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 2,
        }}
      >
        <Link style={LinkStyle} to="/become-seller">
          Become a Seller
        </Link>

        <Link style={LinkStyle} to="/track-order">
          <Badge variant="dot" color="error" sx={{ width: "100%" }}>
            Track Order
          </Badge>
        </Link>
        <Link style={LinkStyle} to="/customer-support">
          Customer Support
        </Link>
      </Box>
    </Drawer>
  );
};

export default HomeDrawer;
