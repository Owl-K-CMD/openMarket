import React from 'react'
import { Box, Typography, Grid, Button } from '@mui/material'
import {Link} from 'react-router-dom'
import { LinkStyle } from './LinkStyle'

const CustomerService = () => {
  return (
    <Box>
      <Typography variant="h6">Customer Service</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
        <Link style= {LinkStyle} to="/footer-contact-us">Contact Us</Link>
        <Link style= {LinkStyle} to="/footer-faq">FAQ</Link>
        <Link style= {LinkStyle} to="/footer-shipping">Shipping Information</Link>
        <Link style= {LinkStyle} to="/footer-returns">Returns & Exchanges</Link>
        <Link style= {LinkStyle} to="/footer-payment-options">Payment Options</Link>
        <Link style= {LinkStyle} to="/footer-customer-support">Customer Support</Link>
      </Box>
    </Box>
  )
}

export default CustomerService