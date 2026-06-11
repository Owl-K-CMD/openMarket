import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ClientLogin from "./clientAuthLogin";
import CreateClient from "./clientAuthSignUp";
import ClientProfile from "./clientProfile";
import VerifyEmail from "../utils/verifyEmail";
import MailTo from "../utils/MailTo"
import { ClientAuthContext } from "../context/clientAuthContext";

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
const ClientAuth = () => {
  const { client } = React.useContext(ClientAuthContext);

  return (
    <Box component="div" sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 4,
        background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(0, 0, 12))', color: 'white',
      }}>
      {client ? (
        <ClientProfile />
      ) : (
        <>
          <Routes>
            <Route path="" element={<ClientLogin />} />
            <Route path="singup" element={<CreateClient />} />
            <Route path="verify-email/:token" element={<VerifyEmail type="client"  />} />
            <Route path="mail-to" element={<MailTo />} />
          </Routes>
        </>
      )}
    </Box>
  );
};
export default ClientAuth;
