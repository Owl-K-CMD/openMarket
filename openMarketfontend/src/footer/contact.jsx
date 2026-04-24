import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Box, Grid } from '@mui/material';
import CallIcon from '@mui/icons-material/Call';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import EmailIcon from '@mui/icons-material/Email';

const BoxStyle={
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'start',
  gap: 1,
}

const Contact = () => {
  return (
    <Box sx={{ p: 4, backgroundColor: 'rgb(55, 65, 75)' }}>
      <Typography sx={{fontWeight: 'bold'}}>Contact Us</Typography>
      <Box sx={{ display: {xs: 'block', md: 'flex'}, justifyContent: {xs: 'center', md: 'space-between'}, gap: 2, mt: 2 }}>
          <Box component="div" sx={BoxStyle}>
            <EmailIcon />
            <Box sx={{ml: 1}}>
              <Typography sx={{ textAlign: 'start', fontSize: 14}}>
              Email us:
              </Typography>
                <Typography>
                  kumutimam@gmail.com
                </Typography>
            </Box>
          </Box>
          <Box component="div" sx={BoxStyle}>
            <CallIcon />
            <Box>
              <Typography sx={{ textAlign: 'start', fontSize: 14}}>
              Call us:
              </Typography>
                <Typography>
                  0780839970
                </Typography>
            </Box>
          </Box>
          <Box component="div" sx={BoxStyle}>
            <LocationPinIcon />
            <Box>
              <Typography sx={{ textAlign: 'start', fontSize: 14}}>
              Visit us:
              </Typography>
                <Typography>
                  kk 704 st, Kigali, Rwanda
                  </Typography>
            </Box>
          </Box>
      </Box>
    </Box>
  );
};

export default Contact;