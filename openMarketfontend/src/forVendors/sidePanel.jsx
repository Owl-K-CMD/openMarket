import React from "react";
import Divider from "@mui/material/Divider";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import { Box, Typography, Button } from "@mui/material";
import BarChartIcon from "@mui/icons-material/BarChart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import WalletIcon from "@mui/icons-material/Wallet";
import SettingsIcon from "@mui/icons-material/Settings";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Drawer from "@mui/material/Drawer";
import ChatIcon from "@mui/icons-material/Chat";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Badge from "@mui/material/Badge";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { VendorAuthContext } from "../context/vendorAuthContext";

const LinkStyle = {
  textDecoration: "none",
  color: "rgb(118, 185, 154)",
  display: "flex",
  alignItems: "center",
  gap: 0.5,
};

const SidePanel = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [menuVisible, setMenuVisible] = React.useState(false);

  const { vendor } = useContext(VendorAuthContext);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };
  return (
    <Box>
      <Button
        onClick={toggleSidebar}
        sx={{ float: "right", p: 0, position: "absolute" }}
      >
        {sidebarOpen ? (
          <FirstPageIcon />
        ) : (
          <FirstPageIcon sx={{ transform: "rotate(180deg)" }} />
        )}
      </Button>
      <Drawer
        //variant="permanent"
        anchor="left"
        open={sidebarOpen}
        onClose={toggleSidebar}
        sx={{
          //width: sidebarOpen ? 240 : { xs: 0, md: 70 },
          //flexShrink: 0,
          "& .MuiDrawer-paper": {
            //width: sidebarOpen ? 240 : { xs: 0, md: 70 },
            transition: "0.3s",
            overflowX: "hidden",
            justifyContent: "space-between",
            backgroundColor: "rgb(13, 31, 26)",
            color: "rgb(118, 185, 154)",
            pb: 2,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            border: 1,
            borderColor: "blue",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
            }}
          >
            <Typography variant="h6" noWrap component="div">
              Open Market
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Button onClick={toggleSidebar} sx={{ float: "right", p: 0 }}>
              {sidebarOpen ? (
                <FirstPageIcon />
              ) : (
                <FirstPageIcon sx={{ transform: "rotate(180deg)" }} />
              )}
            </Button>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              pl: 1,
              fontWeight: "bold",
            }}
          >
            <Divider color="rgb(118, 185, 154)" size="2" />
            <Link
              to="/become-seller/"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  {" "}
                  <DashboardIcon /> Dashboard{" "}
                </Typography>
              ) : (
                <DashboardIcon />
              )}
            </Link>

            <Link
              to="/become-seller/messages"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              <Badge badgeContent={3} color="error" sx={{ width: "100%" }}>
                {sidebarOpen ? (
                  <Typography>
                    <ChatIcon /> Messages{" "}
                  </Typography>
                ) : (
                  <ChatIcon />
                )}
              </Badge>
            </Link>

            <Link
              to="/become-seller/profile"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  <PersonOutlineIcon /> Profile
                </Typography>
              ) : (
                <PersonOutlineIcon />
              )}
            </Link>

            <Link
              to="/become-seller/product"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  <Inventory2Icon /> Product{" "}
                </Typography>
              ) : (
                <Inventory2Icon />
              )}
            </Link>

            <Link
              to="/become-seller/orders"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Badge badgeContent={2} color="error" sx={{ width: "100%" }}>
                  <Typography>
                    <ShoppingCartIcon /> Orders{" "}
                  </Typography>
                </Badge>
              ) : (
                <Badge badgeContent={3} color="error" sx={{ width: "100%" }}>
                  <ShoppingCartIcon />
                </Badge>
              )}
            </Link>

            <Link
              to="become-seller/Analytics"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  <BarChartIcon /> Analytics{" "}
                </Typography>
              ) : (
                <BarChartIcon />
              )}
            </Link>

            <Link
              to="become-seller/customers"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  {" "}
                  <PeopleIcon /> Customers{" "}
                </Typography>
              ) : (
                <PeopleIcon />
              )}
            </Link>

            <Link
              to="become-seller/Wallet"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  {" "}
                  <WalletIcon /> Wallet{" "}
                </Typography>
              ) : (
                <WalletIcon />
              )}
            </Link>

            <Link
              to="become-seller/settings"
              style={LinkStyle}
              onClick={toggleSidebar}
            >
              {sidebarOpen ? (
                <Typography>
                  {" "}
                  <SettingsIcon /> Settings{" "}
                </Typography>
              ) : (
                <SettingsIcon />
              )}
            </Link>
          </Box>

          <Divider color="rgb(118, 185, 154)" />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex" }}>
            <Box
              component="img"
              src={vendor.profilePicture}
              alt="Vendor Profile"
              sx={{
                width: 50,
                /* height:100,*/ borderRadius: "30%",
                objectFit: "cover",
              }}
            />

            <Box sx={{ display: "flex", flexDirection: "column", ml: 2 }}>
              <Typography>{vendor.name}</Typography>
              <Typography>{vendor.email}</Typography>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
};

export default SidePanel;
