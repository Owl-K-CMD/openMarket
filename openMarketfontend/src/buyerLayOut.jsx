import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import { TextField, Typography, Divider, Container } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

import BecomeSellerHome from './forVendors/home';
import Categories from './categoriesAsNavigator'
import DisplayingCommodities from './displayingCommodities';
import ClientAuth from './clients/clientAuth';
import DisplayingCart from './cart/displayingCart'
import MyOrders from './cart/MyOrders'
import Message from './messages/message'
import { ClientAuthContext } from './context/clientAuthContext';


const LinkStyle={
  textDecoration: 'none',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
}
  
const ClientProfilePicture = () => {
  const { client } = React.useContext(ClientAuthContext)

return (
  <Box component="img"
  sx={{width: 25, borderRadius: '50%'}}
  src={client.profilePicture || 'https://via.placeholder.com/150'}
  alt={client.name}
  />
)

}
const BuyerLayOut = () => {
  const { client } = React.useContext(ClientAuthContext)
  return (
      <Box sx={{ '& > :not(style)': { width:'100%' } }}>

        <Box sx={{ fontSize:10, display:'flex', justifyContent:'space-between', backgroundColor:'lightgray' }}>
          <Typography sx={{ fontSize:12 }}>
            Free shipping on all orders over $50!
          </Typography>

          <Box sx={{ display:'flex', gap:2 }}>
            <Link style={LinkStyle} to="/become-seller">Become a Seller</Link>
            <Link style={LinkStyle} to="/track-order">Track Order</Link>
            <Link style={LinkStyle} to="/customer-support">Customer Support</Link>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ display:'flex', alignItems:'center' }}>
          <Typography variant="h5" sx={{ color: 'primary.main', whiteSpace: 'nowrap', fontWeight: 'bold' }}>
            Open Market
          </Typography>

          <TextField
            label="Search"
            variant="standard"
            sx={{ ml:2, width:'90%' }}
          />

          <Box sx={{ display:'flex', gap: 2, flexGrow:1, justifyContent:'flex-end' }}>
            <Link style={LinkStyle} to="/account">{client ? <ClientProfilePicture /> : <AccountCircleIcon/>}Account</Link>
            <Link style={LinkStyle} to="/wishlist"><FavoriteBorderIcon/>Wishlist</Link>
            <Link style={LinkStyle} to="/cart"><ShoppingCartIcon/>Cart</Link>
          </Box>
        </Box>

        <Box sx={{display: 'flex', gap: 2, flexWrap: 'wrap', padding: 1, borderRadius: 2, backgroundColor: 'rgba(220, 220, 220, 0.4)' }}>
          <Link style={LinkStyle} to="/">Home</Link>
          <Categories />
        </Box>

        <Routes>
          <Route path="/" element={<DisplayingCommodities />} />
          <Route path="/category/:categoryId" element={<DisplayingCommodities />} />
          <Route path="/become-seller/*" element={<BecomeSellerHome />} />
          <Route path='/account/*' element={<ClientAuth />} />
          <Route path='/cart' element={<DisplayingCart /> } />
          <Route path='/track-order' element={<MyOrders />} />
          <Route path='/customer-support' element={<Typography>Customer Support Page - Coming Soon!</Typography>} />
          <Route path='/wishlist' element={<Typography>Wishlist Page - Coming Soon!</Typography>} />
          <Route path='/chat/:commodityId' element={<Message />} />
        </Routes>

      </Box>
  )
}

export default BuyerLayOut