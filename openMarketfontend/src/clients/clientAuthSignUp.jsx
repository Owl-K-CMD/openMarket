import React from "react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

import clientService from "../services/clientAuthServices";
import MailTo from "../utils/MailTo"
import IsWaiting from "../isWaiting"

import { ClientAuthContext } from "../context/clientAuthContext";
import { styleLink } from "./clientAuth";

import {
    ValidateAddress,
    ValidateEmail,
    ValidateName,
    ValidatePassword,
    ValidatePhoneNumber,
    ValidateProfilePicture,
    } from "../utils/registrationValidation";


const CreateClients = () => {
  const { login } = useContext(ClientAuthContext);
  const [errors, setErrors] = React.useState({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    profilePicture: "" || null,
    phoneNumber: "",
    email: "",
    password: "",
    address: "",
  });

  const navigate= useNavigate();

  const handleCreateClient = async (e) => {
    e.preventDefault();

    const data = new FormData();
    const newError = {};

    const emailError = ValidateEmail(formData.email);
    if (emailError) newError.email = emailError;

    const passwordError = ValidatePassword(formData.password);
    if (passwordError) newError.password = passwordError;

    const nameError = ValidateName(formData.name);
    if (nameError) newError.name = nameError;

    const addressError = ValidateAddress(formData.address);
    if (addressError) newError.address = addressError;

    const phoneNumberError = ValidatePhoneNumber(formData.phoneNumber);
    if (phoneNumberError) newError.phoneNumber = phoneNumberError;

    const profilePictureError = ValidateProfilePicture(formData.profilePicture);
    if (profilePictureError) newError.profilePicture = profilePictureError;

    setErrors(newError);

    if (Object.keys(newError).length > 0) {
      console.log("Validation errors:", newError);
      return;
    }

    data.append("name", formData.name);
    data.append("address", formData.address);
    data.append("phoneNumber", formData.phoneNumber);
    data.append("email", formData.email);
    data.append("password", formData.password);
    if (formData.profilePicture) {
      data.append("profilePicture", formData.profilePicture);
    }

    try {
      setIsSubmitting(true);
      const response = await clientService.signUpClient(data);
      console.log("Signup successiful:", response)
      navigate("/authanticate/mail-to", {
  state: {
    email: formData.email,
  },
})
      console.log("Client created:", response.data);
    } catch (error) {
      console.error("Error creating client:", error);
      if (error.response) {
        console.error("Error:", error.response.data.message);
        console.error("Response data:", error.response.data);
        console.error("Response status:", error.response.status);
        console.error("Response headers:", error.response.headers);
      }
    } finally {
      setIsSubmitting(false)
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (isSubmitting) {
  return (
    <Box >
      <IsWaiting />
    </Box>
  );
}

  return (
    <Box
      sx={{
        borderRadius: 2,
        p: 4,"& .MuiInputLabel-root.Mui-focused": { color: "rgba(200, 200, 200, 0.5)", }, 
    "& .MuiInputBase-root": { color: "white", fontSize: 19 },
        background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(250, 250, 212))',
      }}
    >
      <Typography sx={{alignSelf: 'center', fontSize: 20, fontWeight: 600}}>
              Sign
              </Typography>
            <Divider sx={{ my: 2 }} />
      <Box>
        Already have account?{" "}
        <Link style={styleLink} to="/authanticate/">
          Login
        </Link>
      </Box>
      <Box
      color="white"
        component="form"
        onSubmit={handleCreateClient}
        sx={{
          "& > :not(style)": { m: 1, display: "flex", flexDirection: "row", },
        }}
        noValidate
        autoComplete="off"
      >
        <Typography sx={{ mb: 1}}>Nb: All field are required</Typography>
        <TextField
          name="name"
          label="Enter Name"
          variant="outlined"
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          name="address"
          label="Enter Location"
          variant="outlined"
          onChange={handleChange}
          error={!!errors.address}
          helperText={errors.address}
        />
        <TextField
          name="phoneNumber"
          label="Enter phone number"
          variant="outlined"
          onChange={handleChange}
          error={!!errors.phoneNumber}
          helperText={errors.phoneNumber}
        />
        <TextField
          name="email"
          label="Enter Email"
          variant="outlined"
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          name="password"
          label="Enter Password"
          variant="outlined"
          type="password"
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
        />
        <input
          accept="image/*"
          style={{ display: "none" }}
          id="profile-picture-upload"
          type="file"
          onChange={(e) =>
            setFormData({ ...formData, profilePicture: e.target.files[0] })
          }
          error={!!errors.profilePicture}
          helpertext={errors.profilePicture}
        />
        <label htmlFor="profile-picture-upload">
          <Button
            variant="contained"
            component="span"
            sx={{
              border: 1,
              borderColor: "grey.500",
              fontWeight: 400,
              backgroundColor: "transparent",
              color: "black",
            }}
          >
            Upload Profile Picture
          </Button>
          <span style={{ marginLeft: "10px", color: "grey" }}>
            {formData.profilePicture
              ? formData.profilePicture.name
              : "No file chosen"}
          </span>
        </label>
        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: "rgb(20, 29, 40)",
            color: "white",
            fontWeight: 600,
          }}
        >
          Create User
        </Button>
      </Box>
    </Box>
  );
};

export default CreateClients;
