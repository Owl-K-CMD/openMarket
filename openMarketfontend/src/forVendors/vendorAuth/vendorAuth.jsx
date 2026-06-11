import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import VendorLogin from "./vendorAuthLogin";
import VendorSignUp from "./vendorAuthSignUp";
import VendorProfile from "./vendorProfile";
import VerifyEmail from "../../utils/verifyEmail";
import MailTo from "../../utils/MailTo"
import { VendorAuthContext } from "../../context/vendorAuthContext";

export const styleLink = {
  paddingLeft: 14,
  paddingRight: 14,
  justifyContent: "center",
  textAlign: "center",
  color: "inherit",
  textDecoration: "underline",
  fontWeight: 400,
  fontSize: 24,
  borderRadius: 12,
};
const VendorAuth = () => {
  const { vendor } = React.useContext(VendorAuthContext);

  return (
    
    <Box component="div" sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: '100%',
        background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(0, 0, 12))', color: 'white',
      }}>
      {vendor ? (
        <VendorProfile />
      ) : (
        <>
          <Routes>
            <Route path="" element={<VendorLogin />} />
            <Route path="vendorSignup" element={<VendorSignUp />} />
            <Route path="verify-email/:token" element={<VerifyEmail type= "vendor"  />} />
            <Route path="mail-to" element={<MailTo />} />
          </Routes>
        </>
      )}
      </Box>
  );
};
export default VendorAuth;
