import react from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { Link } from "react-router-dom";
import clientService from "../services/clientAuthServices";
import { useContext } from "react";
import { ClientAuthContext } from "../context/clientAuthContext";
import { styleLink } from "./clientAuth";

const CreateClients = () => {
  const { login } = useContext(ClientAuthContext);
  const [formData, setFormData] = react.useState({
    name: "",
    profilePicture: "" || null,
    phoneNumber: "",
    email: "",
    password: "",
    address: "",
  });

  const handleCreateClient = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", formData.name);
    data.append("address", formData.address);
    data.append("phoneNumber", formData.phoneNumber);
    data.append("email", formData.email);
    data.append("password", formData.password);
    if (formData.profilePicture) {
      data.append("profilePicture", formData.profilePicture);
    }

    try {
      const response = await clientService.signUpClient(data);

      login(response.client, response.token, response.refreshToken);
      console.log(
        "Client token stored in localStorage:",
        localStorage.getItem("clientToken"),
      );
      console.log("Client created:", response.data);
    } catch (error) {
      console.error("Error creating client:", error);
      if (error.response) {
        console.error("Error:", error.response.data.message);
        console.error("Response data:", error.response.data);
        console.error("Response status:", error.response.status);
        console.error("Response headers:", error.response.headers);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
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
        <Link style={styleLink} to="/account/">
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
        />
        <TextField
          name="address"
          label="Enter Location"
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          name="phoneNumber"
          label="Enter phone number"
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          name="email"
          label="Enter Email"
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          name="password"
          label="Enter Password"
          variant="outlined"
          type="password"
          onChange={handleChange}
        />
        <input
          accept="image/*"
          style={{ display: "none" }}
          id="profile-picture-upload"
          type="file"
          onChange={(e) =>
            setFormData({ ...formData, profilePicture: e.target.files[0] })
          }
        />
        <label htmlFor="profile-picture-upload">
          <Button
            variant="contained"
            component="span" //sx={{ backgroundColor: "rgb(20, 29, 40)", color: "white" }}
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
