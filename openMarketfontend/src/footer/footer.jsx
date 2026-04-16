import react from 'react';
import { Box, Typography, Link, Grid } from '@mui/material';
import Connection from './connection';
import QuickLink from './quickLink';
import QuickLinkForSeller from './quickLinkForSeller';
import CustomerService from './customerService';
import Contact from './contact';
const Footer = () => {
    return (
        <Box sx={{ backgroundColor: 'rgb(90, 90, 90)', textAlign: 'center' }}>
            <Grid container spacing={{ md: 4, xs: 12 }} sx={{ }}>
            <Connection />
            <QuickLink />
            <QuickLinkForSeller />
            <CustomerService />
            </Grid>
            <Contact />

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