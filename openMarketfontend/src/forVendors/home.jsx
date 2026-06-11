import React from "react";
import { useContext } from "react";

import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

import SidePanel from "./sidePanel";
import { Link, Routes, Route } from "react-router-dom";
import Profile from "./vendorAuth/vendorProfile";
import VendorAuth from "./vendorAuth/vendorAuth";
import { VendorAuthContext } from "../context/vendorAuthContext";
import AddNewCommodities from "./addNewComodities";
import Dashboard from "./dashboard";
import CommoditiesList from "./commoditiesLis";
import DisplayingOrder from "./orderDisplay";
import Message from "./messages/message";
import EditCommodity from "./editCommodities";
import AddDiscount from "./addDiscount";
import Wallet from "./wallet";

const BecomeSellerHome = () => {
  const [isVendorLogin, setIsVendorLogin] = React.useState(true);

  const { vendor } = useContext(VendorAuthContext);

  const toggleForm = () => {
    setIsVendorLogin((prev) => !prev);
  };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "rgb(118, 185, 154)",
          background: 'linear-gradient(to right, rgb(255, 251, 254), rgb(220, 220, 225))',
          position: "sticky",
          top: 0,
          zIndex: 100,
          fontSize: 14,
          fontWeight: "bold",
          mb: 2,
          display: "flex",
          alignItems: "center",
          gap: 0.5,
        }}
      >
        <KeyboardBackspaceIcon />
        Go to Marketplace
      </Link>
      {vendor ? (
        <Box component="div"
          sx={{
            display: "flex",
            width: "100%",}}
            >
          <SidePanel />
          <Box  component="div"
            sx={{
              flexGrow: 1,
              background:
                "linear-gradient(to right, rgb(12, 31, 24), rgb(0, 10, 5))",
              color: "white",
            }}
          >
            <Typography variant="h5" align="center" sx={{ fontWeight: "bold" }}>
              {vendor.name}
            </Typography>
            <Routes>
              <Route path="/add-commodity" element={<AddNewCommodities />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/product" element={<CommoditiesList />} />
              <Route path="/vendorAuthenticate" element={<VendorAuth />} />
              <Route path="/vendor-profile/" element={<Profile />} />              
              <Route path="/orders" element={<DisplayingOrder />} />
              <Route path="/messages" element={<Message />} />
              <Route path="/messages/:clientId" element={<Message />} />
              <Route path="/edit-commodity/:id" element={<EditCommodity />} />
              <Route path="/make-discount/:id" element={<AddDiscount />} />
              <Route path="/wallet" element={<Wallet />} />
            </Routes>
          </Box>
        </Box>
      ) : (
        <>
        <VendorAuth />
        </>
      )}
    </Box>
  );
};

export default BecomeSellerHome;
