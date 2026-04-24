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