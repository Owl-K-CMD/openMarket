import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Typography, Grid, Button } from '@mui/material'
import { LinkStyle } from './LinkStyle'

const QuickLink = () => {
  return (
    <Box>
      <Typography variant="h6">Quick Links</Typography>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
      <Link style= {LinkStyle} to="/footer-account">Account</Link>
      <Link style= {LinkStyle} to="/footer-about-us">About Us</Link>
      <Link style= {LinkStyle} to="/footer-messages">Messages</Link>
      <Link style= {LinkStyle} to="/footer-wishlist">Wishlist</Link>
      <Link style= {LinkStyle} to="/footer-cart">Cart</Link>
      <Link style= {LinkStyle} to="/footer-customer-support">Customer Support</Link>
    </Box>
      </Box>
  )
}

export default QuickLink