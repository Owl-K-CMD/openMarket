import {useContext} from "react";
import vendorService from "../services/vendorService";
import react from "react";
import { Button, Box, TextField } from "@mui/material";
import { VendorAuthContext } from "../context/vendorAuthContext";
import { useNavigate } from "react-router-dom";



const VendorLogin = () => {
  const { login } = useContext(VendorAuthContext);
  const navigate = useNavigate();
  const [credentials, setCredentials] = react.useState({
    email: '',
    phoneNumber: '',
    password: ''
  });
/*
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await vendorService.loginVendor(credentials);
      console.log('Login successful:', response);
      localStorage.setItem('vendorToken', response.token);
      localStorage.setItem('vendorRefreshToken', response.refreshToken);
      localStorage.setItem('currentVendor', JSON.stringify(response.vendor));
      login(response.vendor);
      navigate('/become-seller');
      console.log('Vendor token stored in localStorage:', localStorage.getItem('vendorToken'));

    } catch (error) {
      console.error('Login failed:', error);
        if (error.response) {
          console.error('Error:', error.response.data.message);
          console.error('Response data:', error.response.data);
          console.error('Response status:', error.response.status);
          console.error('Response headers:', error.response.headers);
        } else {
          console.error('Error:', error.message);
        }
    }
  };*/

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await vendorService.loginVendor(credentials);

    console.log("Login successful:", response);

    login(response.vendor, response.token);

    navigate("/become-seller");

  } catch (error) {
    console.error("Login failed:", error);
  }
};

  return (
    <Box
      component="form" onSubmit={handleLogin}
      sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="email"
        label="Email"
        variant="standard"
        onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
      />
      <TextField
        id="phoneNumber"
        label="Phone Number"
        variant="standard"
        onChange={(e) => setCredentials({ ...credentials, phoneNumber: e.target.value })}
      />
      <TextField
        id="password"
        label="Password"
        type="password"
        variant="standard"
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
      />
      <Button variant="contained" type="submit">Login</Button>
    </Box>
  );
};

export default VendorLogin;