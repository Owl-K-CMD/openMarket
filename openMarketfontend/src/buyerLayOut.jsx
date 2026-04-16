import React from 'react'
import { useNavigate, Routes, Route, Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import { TextField, Typography, Divider, Container } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatIcon from '@mui/icons-material/Chat';
import Badge from '@mui/material/Badge';

import BecomeSellerHome from './forVendors/home';
import Categories from './categoriesAsNavigator'
import DisplayingCommodityWithCategoryCard from './displayCommodityWithCategoryCard'
import ClientAuth from './clients/clientAuth';
import DisplayingCart from './cart/displayingCart'
import MyOrders from './cart/MyOrders'
import Message from './messages/message'
import GetMessage from './messages/getMessage';
import { ClientAuthContext } from './context/clientAuthContext';
import { useUnread } from './context/unReadedMessageContext';
import GettingWishList from './wishList/gettingWishList';
import Commodity from './commodity';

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
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("")

  const { client } = React.useContext(ClientAuthContext)
  const { totalUnread } = useUnread();

    const handleSearch = (e) => {
    if (e.key === 'Enter') {
      navigate(`/?search=${search}`)
    }
  }

  return (
      <Box sx={{ '& > :not(style)': { width:'100%' }, backgroundColor: 'rgba(240, 240, 255, 0.99)', minHeight: '100vh'  }}>
        <Box sx={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: 'rgb(255, 255, 255)', boxShadow: 1 }}> 

        <Box sx={{ fontSize:10, display:'flex', justifyContent:'space-between', backgroundColor:'lightgray' }}>
          <Typography sx={{ fontSize:12 }}>
            Free shipping on all orders over $50!
          </Typography>

          <Box sx={{ display:'flex', gap:2 }}>
            <Link style={LinkStyle} to="/become-seller">Become a Seller</Link>
            
            <Link style={LinkStyle} to="/track-order">
            <Badge variant='dot' color="error" sx={{width: '100%'}}>
              Track Order
            </Badge></Link>
            <Link style={LinkStyle} to="/customer-support">Customer Support</Link>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ display:'flex', alignItems:'center' }}>
          <Box sx={{ display:'flex', alignItems:'center', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',   }}>
          <Typography variant="h5" sx={{ color: 'linear-gradient(to right, rgb(100, 100, 150), rgb(40, 50, 50,))',
            whiteSpace: 'nowrap', fontWeight: 'bold' }}>
            Open Market
          </Typography>
          <Typography  sx={{  fontSize: 15,  }}>
            All in one!
          </Typography>
          </Box>

          <TextField
            label="Search"
            variant="standard"
            sx={{ ml:2, width:'90%' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />

          <Box sx={{ display:'flex', gap: 2, flexGrow:1, justifyContent:'flex-end' }}>
            <Link style={LinkStyle} to="/account">{client ? <ClientProfilePicture /> : <AccountCircleIcon/>}Account</Link>
            
            <Link style={LinkStyle} to="/messages">
            <Badge badgeContent={totalUnread} color="error" sx={{width: '100%'}}>
              <Box sx={{ textDecoration: 'none', display: 'flex', flexDirection: 'column',
                justifyContent: 'center', alignItems: 'center',}}>
            <ChatIcon/>Messages
          </Box>
            </Badge>
            </Link>
            <Link style={LinkStyle} to="/wishlist"><FavoriteBorderIcon/>Wishlist</Link>
            <Link style={LinkStyle} to="/cart"><ShoppingCartIcon/>Cart</Link>
          </Box>
        </Box>

        <Box sx={{display: 'flex', gap: 2, flexWrap: 'wrap', padding: 1, borderRadius: 2, backgroundColor: 'rgba(220, 220, 220, 0.4)' }}>
          <Link style={LinkStyle} to="/">Home</Link>
          <Categories />
        </Box>
        </Box>

        <Routes>
          <Route path="/" element={<DisplayingCommodityWithCategoryCard />} />
          <Route path="/category/:categoryId" element={<DisplayingCommodityWithCategoryCard />} />
          <Route path="/become-seller/*" element={<BecomeSellerHome />} />
          <Route path='/account/*' element={<ClientAuth />} />
          <Route path='/cart' element={<DisplayingCart /> } />
          <Route path='/track-order' element={<MyOrders />} />
          <Route path='/customer-support' element={<Typography>Customer Support Page - Coming Soon!</Typography>} />
          <Route path='/chat/:commodityId' element={<GetMessage />} />
          <Route path='/messages/*' element={<GetMessage />} />
          <Route path='/messages/:vendorId' element={<GetMessage />} />
          <Route path='/wishlist' element={<GettingWishList />} />
          <Route path='/commodity/:commodityId' element={<Commodity />} />
        </Routes>

      </Box>
  )
}

export default BuyerLayOut