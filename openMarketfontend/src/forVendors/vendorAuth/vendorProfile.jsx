import React from 'react';
import { useNavigate } from "react-router-dom";
import { useParams } from 'react-router-dom'; 
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { VendorAuthContext } from '../../context/vendorAuthContext';

const Profile = () => {
  const { vendor, logout } = React.useContext(VendorAuthContext)
  const navigate = useNavigate()
  const vendorId = useParams()

  if (!vendor){
    navigate("/become-seller");
    }

  return (
    <Box sx={{ p: 3, backgroundColor: 'rgb(13, 31, 26)', color: 'rgb(118, 185, 154)', borderRadius: 2 }}>
      <Typography variant="h4" gutterBottom>
        Vendor Profile
      </Typography>
      <Box sx={{ width: 150, height: 150, borderRadius: '50%', overflow: 'hidden', mb: 2 }}
        component="img"
        src={vendor.profilePicture || 'https://via.placeholder.com/150'}
        alt={vendor.name}
      />
      <Typography variant="h6">
        Name: {vendor.name}
      </Typography>
      <Typography variant="h6">
        Email: {vendor.email}
      </Typography>
      <Button variant="contained" color="secondary" sx={{ mt: 3 }} onClick={logout}>
        Logout
      </Button>
    </Box>
  );
};

export default Profile;