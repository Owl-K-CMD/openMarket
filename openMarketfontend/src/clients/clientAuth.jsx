import React from 'react'
import { Route, Routes, Link} from 'react-router-dom'
import { Box, Typography} from '@mui/material'
import ClientLogin from './clientAuthLogin'
import CreateClient from './clientAuthSignUp'
import ClientProfile from './clientProfile'
import { ClientAuthContext } from '../context/clientAuthContext';

export const styleLink = {
        paddingLeft:  14,
        paddingRight:  14,
        justifyContent: 'center',
        textAlign: 'center',
        color: 'inherit',
        textDecoration: 'none',
        backgroundColor: 'rgba(20, 29, 40, 0.8)',
        fontWeight: 'bold',
        fontSize: 24,
        borderRadius: 12
      }
const ClientAuth = () => {
  const { client } = React.useContext(ClientAuthContext)

  return (
    <Box component="div"
    sx={{ }} >
      <Typography>Sign in or create accout to track work</Typography>
      {client? <ClientProfile /> : (
        <>{/*
        <Box sx={{gap: 2}}>
      <Link style={styleLink} to="/account/singup">sign up</Link>
      <Link style={styleLink} to="/account/">Login</Link>
      </Box>*/}
    <Routes>
      <Route path='' element={<ClientLogin />} />
      <Route path='singup' element={<CreateClient />} />
    </Routes>
    </>
      ) }
    </Box>
  )
}
export default ClientAuth