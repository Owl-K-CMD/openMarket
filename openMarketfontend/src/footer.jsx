import react from 'react';
import { Box, Typography, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box sx={{ backgroundColor: 'lightgray', p: 2, mt: 'auto', textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
                &copy; {new Date().getFullYear()} Open Market. All rights reserved.
            </Typography>
            <Box sx={{ mt: 1 }}>
                <Link href="/privacy-policy" color="inherit" sx={{ mx: 1 }}>
                    Privacy Policy
                </Link>
                <Link href="/terms-of-service" color="inherit" sx={{ mx: 1 }}>
                    Terms of Service
                </Link>
                <Link href="/contact-us" color="inherit" sx={{ mx: 1 }}>
                    Contact Us
                </Link>
            </Box>
        </Box>
    );
};

export default Footer;