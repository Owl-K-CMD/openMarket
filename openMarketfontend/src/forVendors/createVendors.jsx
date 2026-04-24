import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Box, TextField } from '@mui/material'
import vendorService from '../services/vendorService'

const CreateVendors = () => {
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

    data.append('name', formData.name)
    data.append('address', formData.address)
    data.append('phoneNumber', formData.phoneNumber)
    data.append('email', formData.email)
    data.append('password', formData.password)
    if (formData.profilePicture) {
      data.append('profilePicture', formData.profilePicture)
    }

    try {
      const response = await vendorService.addVendor(data)
      console.log('Vendor created:', response.data)
      localStorage.setItem('vendorToken', response.data.token)
      localStorage.setItem('vendorRefreshToken', response.data.refreshToken)
      localStorage.setItem('currentVendor', JSON.stringify(response.data.vendor))
      console.log('Vendor token stored in localStorage:', localStorage.getItem('vendorToken'))
      navigate('/become-seller')
    } catch (error) {
      console.error('Error creating vendor:', error)
      if (error.response) {
        console.error('Error:', error.response.data.message)
        console.error('Response data:', error.response.data)
        console.error('Response status:', error.response.status)
        console.error('Response headers:', error.response.headers)
      }
    }
  } 

  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};
    return (
      <Box>
        <Box
      component="form" onSubmit={handleCreateVendor}
      sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
      noValidate
      autoComplete="off"

    >
      <TextField
        name="name"
        id="standard-basic"
        label="Enter Name"
        variant="standard"
        onChange = {handleChange} />
      <TextField
        name="address"
        id="standard-basic"
        label="Enter Location"
        variant="standard"
        onChange = {handleChange} />
      <TextField
        name='phoneNumber'
        id="standard-basic"
        label="Enter Contact"
        variant="standard"
        onChange = {handleChange} />
      <TextField
        name='email'
        id="standard-basic"
        label="Enter Email"
        variant="standard"
        onChange = {handleChange} />
      <TextField
        name='password'
        id="standard-basic"
        label="Enter Password"
        variant="standard"
        type="password"
        onChange = {handleChange}/>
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