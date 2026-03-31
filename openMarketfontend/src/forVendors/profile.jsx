import react from 'react';
import { Box, Button, Typography } from '@mui/material';
import { VendorAuthContext } from '../context/vendorAuthContext';

const Profile = () => {
  const { vendor, logout } = react.useContext(VendorAuthContext)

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