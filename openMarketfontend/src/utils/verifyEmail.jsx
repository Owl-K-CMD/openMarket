import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import clientService from '../services/clientAuthServices';
import vendorService from '../services/vendorService';
import { ClientAuthContext } from "../context/clientAuthContext";
import { VendorAuthContext } from "../context/vendorAuthContext";

const VerifyEmail = ({ type }) => {
  const { token } = useParams();
  const hasVerified = React.useRef(false)
  const navigate= useNavigate()
  const { login: clientLogin } = React.useContext(ClientAuthContext);
  const { login: vendorLogin } = React.useContext(VendorAuthContext);

  React.useEffect(() => {

    if(!token || hasVerified.current) return;

    hasVerified.current=true;

    const verify = async () => {
      try {

        if(type === "client"){
        const response = await clientService.verifyEmail(token);
        clientLogin(response.client, response.token, response.refreshToken);
        navigate("/authanticate")
        console.log("client's email verified", response)
        } 

        if(type === "vendor"){
          const response = await vendorService.verifyEmail(token);
          vendorLogin(response.vendor, response.token, response.refreshToken);
          navigate("/become-seller")
        }

      } catch (error) {
        console.error('Email verification failed:', error);
          if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
  }
      }
    };

    if (token) {
      verify();
    }
  }, [token]);

  return (
    <div>
      <h2>Verifying your email...</h2>
    </div>
  );
};

export default VerifyEmail;