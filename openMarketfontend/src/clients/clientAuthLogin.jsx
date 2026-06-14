import { useContext } from "react";
import { Link } from "react-router-dom";
import clientService from "../services/clientAuthServices";
import React from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import IsWaiting from "../isWaiting";
import { ClientAuthContext } from "../context/clientAuthContext";
import { useNavigate } from "react-router-dom";
import { styleLink } from "./clientAuth";

const ClientLogin = () => {
  const { login } = useContext(ClientAuthContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [credentials, setCredentials] = React.useState({
    email: "",
    phoneNumber: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true)
      const response = await clientService.loginClient(credentials);
      
      login(response.client, response.token);


      navigate("/");
    } catch (error) {
      if(
        error.response?.status === 403 &&
        error.response?.data?.error?.includes("Email not verified")
      ) {
        navigate("/authanticate/mail-to", {
        state: {
          email: credentials.email,
        },
      })
      return;
      }
      console.error("Login fail:", error)
    } finally {
      setIsSubmitting(false)
    }
  };

    if (isSubmitting) {
  return (
    <Box >
      <IsWaiting />
    </Box>
  );
}

  return (
    <Box sx={{ borderRadius: 2, p: 4, "& .MuiInputLabel-root.Mui-focused": { color: "rgba(200, 200, 200, 0.5)", }, 
    "& .MuiInputBase-root": { color: "white", fontSize: 19 },
      background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(250, 250, 212))' }}>
      <Typography sx={{alignSelf: 'center', fontSize: 20, fontWeight: 600}}>
        Login to your account
        </Typography>
      <Divider sx={{ my: 2 }} />
      <Box>
        Or new here?{" "}
        <Link style={styleLink} to="/authanticate/singup">
          sign up
        </Link>
      </Box>
      <Box
        component="form"
        onSubmit={handleLogin}
        sx={{ "& > :not(style)": { m: 1, display: 'flex', flexDirection: 'row',} }}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="email"
          label="Email"
          variant="outlined"
          onChange={(e) =>
            setCredentials({ ...credentials, email: e.target.value })
          }
        />
        <TextField
          id="phoneNumber"
          label="Phone Number"
          variant="outlined"
          onChange={(e) =>
            setCredentials({ ...credentials, phoneNumber: e.target.value })
          }
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          variant="outlined"
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
        />
        <Button variant="contained" type="submit">
          Login
        </Button>
      </Box>
    </Box>
  );
};

export default ClientLogin;
