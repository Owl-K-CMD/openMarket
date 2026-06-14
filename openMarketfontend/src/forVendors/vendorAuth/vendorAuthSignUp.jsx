import React from 'react'
import { useNavigate } from 'react-router-dom'
import { styleLink } from "../../clients/clientAuth";
import { Link } from "react-router-dom";
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IsWaiting from "../../isWaiting";

import vendorService from '../../services/vendorService'

import { ValidateAddress, ValidateEmail, ValidateName, ValidatePassword, ValidatePhoneNumber, ValidateProfilePicture,
    } from '../../utils/registrationValidation'

const CreateVendors = () => {
  const [errors, setErrors] = React.useState({})
  const [isSubmitting, setIsSubmitting]= React.useState(false)
  const [formData, setFormData] = React.useState({
    name: '',
    profilePicture: '' || null,
    phoneNumber: '',
    email: '',
    password: '',
    address: '',

  })

  const navigate = useNavigate()

  const handleCreateVendor = async (e) => {
    e.preventDefault()

    const data = new FormData()
    const newError = {}

    const emailError = ValidateEmail(formData.email)
    if (emailError) newError.email = emailError

    const passwordError = ValidatePassword(formData.password)
    if (passwordError) newError.password = passwordError

    const nameError = ValidateName(formData.name)
    if (nameError) newError.name = nameError

    const addressError = ValidateAddress(formData.address)
    if (addressError) newError.address = addressError

    const phoneNumberError = ValidatePhoneNumber(formData.phoneNumber)
    if (phoneNumberError) newError.phoneNumber = phoneNumberError

    const profilePictureError = ValidateProfilePicture(formData.profilePicture)
    if (profilePictureError) newError.profilePicture = profilePictureError

    if (Object.keys(newError).length > 0) {
      setErrors(newError)
      return
    }


    data.append('name', formData.name)
    data.append('address', formData.address)
    data.append('phoneNumber', formData.phoneNumber)
    data.append('email', formData.email)
    data.append('password', formData.password)
    if (formData.profilePicture) {
      data.append('profilePicture', formData.profilePicture)
    }

    try {
      setIsSubmitting (true)
      const response = await vendorService.addVendor(data)
      navigate("/become-seller/mail-to")
    } catch (error) {
      console.error('Error creating vendor:', error)
      if (error.response) {
        console.error('Error:', error.response.data.message)
        console.error('Response data:', error.response.data)
        console.error('Response status:', error.response.status)
        console.error('Response headers:', error.response.headers)
      }
    } finally {
      setIsSubmitting (false)
    }
  } 

  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};

if (isSubmitting) {
  return (
    <Box>
    <IsWaiting />
    </Box>
  )
  }

    return (
      <Box
      sx={{
        borderRadius: 2,
        p: 4,"& .MuiInputLabel-root.Mui-focused": { color: "rgba(200, 200, 200, 0.5)", }, 
    "& .MuiInputBase-root": { color: "white", fontSize: 19 },
        background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(250, 250, 212))',
      }}>
            <Typography sx={{alignSelf: 'center', fontSize: 20, fontWeight: 600}}>
                    Sign
                    </Typography>
                  <Divider sx={{ my: 2 }} />
            <Box>
              Already have account?{" "}
              <Link style={styleLink} to="/become-seller/">
                Login
              </Link>
            </Box>
        <Box
      component="form" onSubmit={handleCreateVendor}
      //sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
      noValidate
      autoComplete="off"
sx={{
          "& > :not(style)": { m: 1, display: "flex", flexDirection: "row", },
        }}
    >
      <TextField
        name="name"
        id="standard-basic"
        label="Enter Name"
        variant="standard"
        onChange = {handleChange}
        error={!!errors.name}
        helperText={errors.name}
        />
      <TextField
        name="address"
        id="standard-basic"
        label="Enter Location"
        variant="standard"
        onChange = {handleChange}
        error={!!errors.address}
        helperText={errors.address}
        />
      <TextField
        name='phoneNumber'
        id="standard-basic"
        label="Enter Contact"
        variant="standard"
        onChange = {handleChange}
        error={!!errors.phoneNumber}
        helperText={errors.phoneNumber}
        />
      <TextField
        name='email'
        id="standard-basic"
        label="Enter Email"
        variant="standard"
        onChange = {handleChange}
        error={!!errors.email}
        helperText={errors.email}
        />
      <TextField
        name='password'
        id="standard-basic"
        label="Enter Password"
        variant="standard"
        type="password"
        onChange = {handleChange}
        error={!!errors.password}
        helperText={errors.password}
        />
      <input
        accept="image/*"
        style={{ display: 'none' }}
        id="profile-picture-upload"
        type="file"
        onChange={(e) => setFormData({ ...formData, profilePicture: e.target.files[0] })}
      />
      <label htmlFor="profile-picture-upload">
        <Button variant="contained" component="span">
          Upload Profile Picture
        </Button>
        <span>{formData.profilePicture ? formData.profilePicture.name : 'No file chosen'}</span>
      </label>
      <Button variant="contained" type="submit">Create Vendor</Button>
      </Box>
    </Box>
    )
}

export default CreateVendors