import React from 'react'
import { Box, Typography, Grid, Button } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

const Connection = () => {
  return (
    <Box>
      <Typography>OpenMarket</Typography>
      <Typography sx={{mt: 2, fontWeight: 2}}>Your trusted multi-vendor marketplace connecting 
        buyers with quality sellers worldwide.
        Shop with confidence.</Typography>

        <Box>
          <WhatsAppIcon />
          <FacebookIcon />
          <XIcon />
          <InstagramIcon />
          <YouTubeIcon />
          </Box>
    </Box>
  )
}

export default Connection