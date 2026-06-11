import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import GetAllVendor from "./getAllVendor";
import Messages from "./message";
import GetVendorDrawer from "./getVendorDrawer";

import { useNavigate } from "react-router-dom";
import { ClientAuthContext } from "../context/clientAuthContext";

const GetMessage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const { client } = React.useContext(ClientAuthContext);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!client) {
      navigate("/authanticate/");
    }
  }, [client, navigate]);

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: { xs: "block", md: "flex" } }}>
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <GetAllVendor />
      </Box>
      <Button sx={{ display: { sx: "block", md: "none"}}} onClick={toggleDrawer}>Select Receiver</Button>
      <GetVendorDrawer open={isDrawerOpen} onClose={toggleDrawer} />
      <Messages />
    </Box>
  );
};

export default GetMessage;
