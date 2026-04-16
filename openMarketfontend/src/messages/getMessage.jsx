import { Box, } from "@mui/material";
import React from "react";
import GetAllVendor from './getAllVendor';
import Messages from './message';

const GetMessage = () => {

  return (
    <Box sx={{ display: 'flex' }}>
            <GetAllVendor />
            <Messages />
    </Box>
  );
};

export default GetMessage;
