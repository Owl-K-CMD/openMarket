import react from 'react';
import { useContext } from "react";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { ClientAuthContext } from '../context/clientAuthContext';

const ClientProfile = () => {
  const { client, logout } = react.useContext(ClientAuthContext)

  return (
    <Box sx={{ backgroundColor: 'rgb(13, 31, 26)', color: 'rgb(118, 185, 154)', }}>
      <Box sx={{ width: 50, height: 50, borderRadius: '50%', overflow: 'hidden',}}
        component="img"
        src={client.profilePicture || 'https://via.placeholder.com/150'}
        alt={client.name}
      />
      <Typography variant="h6">
        Name: {client.name}
      </Typography>
      <Typography variant="h6">
        Email: {client.email}
      </Typography>
      <Button variant="contained" color="secondary" sx={{ mt: 3 }} onClick={logout}>
        Logout
      </Button>
    </Box>
  );
};

export default ClientProfile;