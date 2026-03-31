import react from 'react'
import { Button, Box, TextField, emphasize, Typography} from '@mui/material'
import {  Link } from 'react-router-dom'
import clientService from '../services/clientAuthServices'
import { useContext } from "react";
import { ClientAuthContext } from "../context/clientAuthContext";
import { styleLink } from './clientAuth';

const CreateClients = () => {
  const { login } = useContext(ClientAuthContext);
  const [formData, setFormData] = react.useState({
    name: '',
    profilePicture: '' || null,
    phoneNumber: '',
    email: '',
    password: '',
    address: '',

  })

  const handleCreateClient = async (e) => {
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
      const response = await clientService.signUpClient(data)
      
      login(response.client, response.token, response.refreshToken)
      console.log('Client token stored in localStorage:', localStorage.getItem('clientToken'))
      console.log('Client created:', response.data)
    } catch (error) {
      console.error('Error creating client:', error)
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
        <Box>already have account 
          <Link style={styleLink} to="/account/">Login</Link>
        </Box>
        <Box
      component="form" onSubmit={handleCreateClient}
      sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
      noValidate
      autoComplete="off"

    >
      <TextField  name="name" label="Enter Name" variant="standard"  onChange = {handleChange} />
      <TextField  name="address" label="Enter Location" variant="standard" onChange = {handleChange} />
      <TextField  name="phoneNumber" label="Enter phone number" variant="standard" onChange = {handleChange} />
      <TextField  name="email" label="Enter Email" variant="standard" onChange = {handleChange} />
      <TextField  name="password" label="Enter Password" variant="standard" type="password" onChange = {handleChange}/>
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
      <Button variant="contained" type="submit">Create User</Button>
      </Box>
    </Box>
    )
}

export default CreateClients