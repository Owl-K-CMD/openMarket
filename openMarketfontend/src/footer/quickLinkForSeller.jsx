import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { LinkStyle } from './LinkStyle';

const QuickLinkForSeller = () => {
    return (
        <Box>
            <Typography variant="h6">Quick Links for Sellers</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                <Link style= {LinkStyle} to="/seller-dashboard">Seller Dashboard</Link>
                <Link style= {LinkStyle} to="/manage-products">Manage Products</Link>
                <Link style= {LinkStyle} to="/orders">Orders</Link>
                <Link style= {LinkStyle} to="/messages">Messages</Link>
                <Link style= {LinkStyle} to="/account-settings">Account Settings</Link>
                <Link style= {LinkStyle} to="/customer-support">Customer Support</Link>
            </Box>
        </Box>
    );
};

export default QuickLinkForSeller;