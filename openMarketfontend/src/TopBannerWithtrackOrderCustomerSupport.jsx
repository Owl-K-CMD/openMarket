import React from "react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import ChatIcon from "@mui/icons-material/Chat";

import { LinkStyle } from "./buyerLayOut";

const TopBannerWithtrackOrderCustomerSupport = () => {
  return (
        <Box
          sx={{
            fontSize: 10,
            display: { xs: "none", md: "flex" },
            justifyContent: "space-between",
            color: "white",
            backgroundColor: "rgb(15, 15, 12)",
          }}
        >
          <Typography sx={{ fontSize: 12 }}>
            Free shipping on all orders over $50!
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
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
        </Box>
  );
};

export default TopBannerWithtrackOrderCustomerSupport;