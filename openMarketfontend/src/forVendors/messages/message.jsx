import React from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

import GetSender from "./getSender";
import GetMessage from "./getMessage";
import { UnreadProvider } from "../../context/unReadedMessageContext";
import { VendorAuthContext } from "../../context/vendorAuthContext";
import { socket } from "../../socket";

const Message = () => {
  const { vendor } = React.useContext(VendorAuthContext);
  const [open, setOpen] = React.useState(true);

    const toggleDrawer = () => {
    setOpen(prev => !prev);
  };

  if (!vendor) {
    console.log("Vendor not ready yet");
    return (
      <Box>
        <GetMessage />
        <GetSender />
      </Box>
    );
  }

  React.useEffect(() => {
    if (vendor?.id) {
      socket.emit("userOnline", { userId: vendor.id });
      //console.log("Vendor registered online:", vendor.id);
    }
  }, [vendor]);

  console.log("Passing userId to UnreadProvider:", vendor.id);

  return (
    <Box sx={{ display: "block", width: '100%', /*height: "100%"*/ }}>
      <UnreadProvider userId={vendor.id} model="Vendor">
        <GetSender />
        <GetMessage />
      </UnreadProvider>
    </Box>
  );
};

export default Message;
