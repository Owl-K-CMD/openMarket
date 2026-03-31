import {useContext} from "react";
import {  Link } from 'react-router-dom'
import clientService from "../services/clientAuthServices";
import react from "react";
import { Button, Box, TextField } from "@mui/material";
import { ClientAuthContext } from "../context/clientAuthContext";
import { useNavigate } from "react-router-dom";
import {styleLink} from './clientAuth'



const ClientLogin = () => {
  const { login } = useContext(ClientAuthContext);
  const navigate = useNavigate();
  const [credentials, setCredentials] = react.useState({
    email: '',
    phoneNumber: '',
    password: ''
  });

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await clientService.loginClient(credentials);

    console.log("Login successful:", response);

    login(response.client, response.token);

    navigate("/");

  } catch (error) {
    console.error("Login failed:", error);
  }
};

  return (
    <Box>
    <Box>
      Are you new 
            <Link style={styleLink} to="/account/singup">sign up</Link>
    </Box>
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
    </Box>
  );
};

export default ClientLogin;