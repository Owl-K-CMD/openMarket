import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Drawer from "@mui/material/Drawer";

import TopBannerWithtrackOrderCustomerSupport from "./TopBannerWithtrackOrderCustomerSupport";
import SecondNavBarWithMessageAccount from "./secondNavBarWithMessageAccount";
import BecomeSellerHome from "./forVendors/home";
import Categories from "./categoriesAsNavigator";
import DisplayingCommodityWithCategoryCard from "./displayCommodityWithCategoryCard";
import ClientAuth from "./clients/clientAuth";
import DisplayingCart from "./cart/displayingCart";
import MyOrders from "./cart/MyOrders";
import Message from "./messages/message";
import GetMessage from "./messages/getMessage";
import GettingWishList from "./wishList/gettingWishList";
import Commodity from "./commodity";
import Home from "./home";
import SearchBox from "./searchBox";

export const LinkStyle = {
  textDecoration: "none",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  fontSize: { xs: 10, md: 14 },
};

const BuyerLayOut = () => {
const [isCategoriesOpen, setIsCategoriesOpen] = React.useState(false);
const [isSearchBoxVisible, setIsSearchBoxVisible] = React.useState(false);

const toggleCategoriesOpen = () => {
  setIsCategoriesOpen((prev) => !prev);
};

const handleSearchToggle = () => {
  setIsSearchBoxVisible((prev) => !prev);
};

  return (
    <Box sx={{ "& > :not(style)": { width: "100%" }, minHeight: "100vh" }}>
        <Box sx={{
          
          position: "sticky",
          top: 0,
          zIndex: 1000,
          boxShadow: 1,
          maxWidth: '100%',
          backgroundColor: "rgb(0, 0, 12)",
          display: "block",
        }}>
      <Box
        sx={{
          flexDirection: "row" ,
        }}
      >
        <TopBannerWithtrackOrderCustomerSupport />
        <Divider />
        <SecondNavBarWithMessageAccount onSearchClick={handleSearchToggle}/>
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 2,
            flexWrap: "wrap",
            padding: 1,
            backgroundColor: " rgb(11, 11, 24)",
            flexDirection: 'row'
          }}
        >
          <Link style={LinkStyle} to="/">
            Home
          </Link>
          <Categories />
        </Box>
      </Box>
      {isSearchBoxVisible && (
  <Box sx={{ display: { xs: "block", md: "none" } }}>
    <SearchBox />
  </Box>
)}
      </Box>
      <Routes>
        <Route path="/chat/:commodityId" element={<GetMessage />} />
        <Route path="/messages/*" element={<GetMessage />} />
        <Route path="/messages/:vendorId" element={<GetMessage />} />
      </Routes>
      <Home />
      <Routes>
        <Route path="/" element={<DisplayingCommodityWithCategoryCard />} />
        <Route
          path="/category/:categoryId"
          element={<DisplayingCommodityWithCategoryCard />}
        />
        <Route path="/become-seller/*" element={<BecomeSellerHome />} />
        <Route path="/authanticate/*" element={<ClientAuth />} />
        <Route path="/cart" element={<DisplayingCart />} />
        <Route path="/track-order" element={<MyOrders />} />
        <Route
          path="/customer-support"
          element={
            <Typography>Customer Support Page - Coming Soon!</Typography>
          }
        />
        <Route path="/wishlist" element={<GettingWishList />} />
        <Route path="/commodity/:commodityId" element={<Commodity />} />
      </Routes>
    </Box>
  );
};

export default BuyerLayOut;
