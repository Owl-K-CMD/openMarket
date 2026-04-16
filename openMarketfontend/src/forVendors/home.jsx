import React from 'react';
import { useContext } from "react";

import { Box, Typography, Button, TextField } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

import SidePanel from './sidePanel';
import { Link, Routes, Route } from 'react-router-dom';
import VendorLogin from './vendorLogin';
import CreateVendors from './createVendors';
import Profile from './profile';
import { VendorAuthContext } from "../context/vendorAuthContext";
import AddNewCommodities from './addNewComodities';
import Dashboard from './dashboard';
import CommoditiesList from './commoditiesLis';
import DisplayingOrder from './orderDisplay';
import Message from './messages/message';
import EditCommodity from './editCommodities';
import AddDiscount from './addDiscount'

const BecomeSellerHome = () => {
  const [isVendorLogin, setIsVendorLogin] = React.useState(true);

    const { vendor } = useContext(VendorAuthContext);

  const toggleForm = () => {
    setIsVendorLogin(prev => !prev);
  };

return (
  <Box sx={{ display:'flex', flexDirection:'column', alignItems:'center',}}>
    <Link to="/" 
    style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)',
    fontSize: 14, fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <KeyboardBackspaceIcon />Go to Marketplace
    </Link>
    {vendor ? (

<Box sx={{ display: "flex", width: "100%",}}>
  <SidePanel />
  <Box sx={{ flex:1, backgroundColor: 'rgb(21, 45, 37)', color: 'rgb(223, 248, 234)'}}>
    <Box sx={{bgcolor: 'rgba(13,31, 26, 0.6)', display: 'flex'}}>
    <TextField id="standard-basic" label="Search" variant="standard"
      sx={{ bgcolor: 'rgba(19, 45, 29, 0.6)', m: 2, width: '100%', borderRadius: 3, pl: 1}}/>
      <NotificationsNoneIcon />
      </Box>

    <Typography variant="h5" align="center" sx={{  fontWeight: 'bold' }}>
      {vendor.name}, <em>Welcome to your Seller Dashboard!</em>
    </Typography>
    <Routes>
      <Route path="/add-commodity" element={<AddNewCommodities />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/product" element={<CommoditiesList />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/orders" element={<DisplayingOrder />} />
      {/*<Route path="/messages/:clientId" element={<Message />} />*/}
      <Route path="/messages" element={<Message />} />
      <Route path="/messages/:clientId" element={<Message />} />
      <Route path="/edit-commodity/:id" element={<EditCommodity />} />
      <Route path="/make-discount/:id" element={<AddDiscount />} />
    </Routes>

  </Box>

</Box>

) : (
      <>
        <p>Create an account or log in to become a seller.</p>

        <Box sx={{ display:'flex', gap:2, mb:4 }}>
          <Link to="/become-seller/auth" onClick={toggleForm}>
            {isVendorLogin ? "Create an Account" : "Log In"}
          </Link>
        </Box>

        <Routes>
          <Route path="auth" element={isVendorLogin ? <VendorLogin /> : <CreateVendors  />} />
        </Routes>
      </>
    )}
  </Box>
);
}

export default BecomeSellerHome