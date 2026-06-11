import React from "react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import ChatIcon from "@mui/icons-material/Chat";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from '@mui/icons-material/Home';

import { useContext } from "react";
import SearchBox from "./searchBox";
import HomeDrawer from "./HumbergerDrawer/Home";
import { ClientAuthContext } from "./context/clientAuthContext";
import { useUnread } from "./context/unReadedMessageContext";
import { LinkStyle } from "./buyerLayOut";

const ClientProfilePicture = () => {
  const { client } = React.useContext(ClientAuthContext);
  return (
    <Box
      component="img"
      sx={{ width: 25, borderRadius: "50%" }}
      src={client.profilePicture || "https://via.placeholder.com/150"}
      alt={client.name}
    />
  );
};

const SecondNavBarWithMessageAccount = ({ onSearchClick }) => {
  const { client } = useContext(ClientAuthContext);
  const { totalUnread } = useUnread();
  const [isCategoriesOpen, setIsCategoriesOpen] = React.useState(false);

  const toggleCategoriesOpen = () => {
    setIsCategoriesOpen((prev) => !prev);
  };

  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: " rgb(240, 250, 250)",
        maxWidth: '100%'
      }}
    >
      <Box sx={{ display: { xs: "flex", md: "none" } }}>
      <Button onClick={toggleDrawer}>
        <MenuOpenIcon sx={{ display: { xs: "block", md: "none" }, mr: 1 }} />
      </Button>
        <HomeDrawer open={isDrawerOpen} onClose={toggleDrawer} />
        <Link style={{ ...LinkStyle, }} to="/">
          <HomeIcon />
        </Link>
        </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            whiteSpace: "nowrap",
            fontWeight: "bold",
            fontSize: { xs: 16, md: 24 },
          }}
        >
          Open Market
        </Typography>
        <Typography
          sx={{
            fontSize: 15,
            display: { xs: "none", md: "block" },
          }}
        >
          All in one!
        </Typography>
        <Box component='span' sx={{ display: { xs: "block", md: "none" }, fontSize: 12 }}>
        <Button onClick={onSearchClick}>
          <SearchIcon />
        </Button>
        </Box>
      </Box>
      <Box sx={{ flexGrow: 1,  display: { xs: "none", md: "block" } }}>
        <SearchBox />
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          //flexGrow: 1,
          //justifyContent: "center",
        }}
      >
        <Link style={LinkStyle} to="/authanticate/">
          {client ? <ClientProfilePicture /> : <AccountCircleIcon />}
          <Typography sx={{ display: { xs: "none", md: "block" } }}>
            Account
          </Typography>
        </Link>

        <Link style={LinkStyle} to="/messages">
          <Badge
            badgeContent={totalUnread}
            color="error"
            sx={{ width: "100%" }}
          >
            <Box
              sx={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ChatIcon />
              <Typography sx={{ display: { xs: "none", md: "block" } }}>
                Messages
              </Typography>
            </Box>
          </Badge>
        </Link>
        <Link style={LinkStyle} to="/wishlist">
          <FavoriteBorderIcon />
          <Typography sx={{ display: { xs: "none", md: "block" } }}>
            Wishlist
          </Typography>
        </Link>
        <Link style={LinkStyle} to="/cart">
          <ShoppingCartIcon />
          <Typography sx={{ display: { xs: "none", md: "block" } }}>
            Cart
          </Typography>
        </Link>
      </Box>
    </Box>
  );
};

export default SecondNavBarWithMessageAccount;
