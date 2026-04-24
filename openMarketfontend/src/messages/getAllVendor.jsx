import React from 'react'
import { NavLink, } from 'react-router-dom';
import vendorService from "../services/vendorService";

import Box from "@mui/material/Box";
import TextField from '@mui/material/TextField';
import ListItem from '@mui/material/ListItem';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';

import {useUnread} from '../context/unReadedMessageContext'
import { ClientAuthContext } from '../context/clientAuthContext';
import { socket } from "../socket";

const GetAllVendor  = () => {
  const [vendor, setVendor] = React.useState(null)
  const [vendors, setVendors] = React.useState([])
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const { unreadCounts, setUnreadCounts } = useUnread();

  const { client } = React.useContext(ClientAuthContext);
  
    const toggleSidebar = () => {
      setSidebarOpen(prev => !prev)
    }


  React.useEffect(() => {
    const fechtVendor = async () => {
      try {
        const data = await vendorService.getVendors()
        setVendor(data)
      } catch (error) {
        console.error('Error fetching vendor:', error)
        if (error.response) {
          console.error('Response data:', error.response.data)
          console.error('Response status:', error.response.status)
          console.error('Response headers:', error.response.headers)
        }
      }
    }
    fechtVendor()
  }, [])

  React.useEffect(() => {
  console.log("CLIENT unreadCounts:", unreadCounts);

  vendors.forEach(v => {
    const convId = `${client?.id}_${v.id}`;
    //console.log(`Vendor ${v.name} -> ${convId}:`, unreadCounts[convId] || 0);
  });
}, [unreadCounts, vendors, client]);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarOpen ? 240 : 70,
        zIndex: 1,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
        width: sidebarOpen ? 240 : 70,
        position: 'relative',
        transition: "0.3s",
        overflowX: "hidden",
        backgroundColor: 'rgb(253, 251, 255)',
          }
    }}>

      <Box sx={{display: 'flex', justifyContent: 'space-between', }}>
    <TextField
      label="Search vendors..."
      variant="outlined"
      sx={{ width:'90%' }}
    />

<IconButton onClick={toggleSidebar} sx={{ }}>
  {sidebarOpen ? (
    <FirstPageIcon sx={{p: 0}}/>
  ) : (
    <FirstPageIcon sx={{ transform: 'rotate(180deg)' }} />
  )}
</IconButton>
</Box>
    {vendor && vendor.map((v, index) => {
      const conversationId = `${client.id}_${v.id}`;
      const unreadCount = unreadCounts[conversationId] || 0;

      return (
      <ListItem
  key={v.id}
  component={NavLink}
  to={`/messages/${v.id}`}
  sx={{
    '&.active': {
      backgroundColor: 'rgba(0,0,0,0.08)',
      fontWeight: 'bold',
      borderLeft: '4px solid green',
    }
  }}
  onClick={() => {
    const convId = `${client.id}_${v.id}`;

    setUnreadCounts(prev => ({
      ...prev,
      [convId]: 0
    }));

    socket.emit("markAsRead", {
      conversationId: convId,
      userId: client.id
    });
  }}
>
  <Badge
    badgeContent={unreadCount}
    color="primary"
    showZero={false}
  >
    <span>{index + 1}. {v.name}</span>
  </Badge>
</ListItem>
)})}
    </Drawer>
  );
};

export default GetAllVendor;