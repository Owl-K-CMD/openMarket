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
import SenderSkeleton from "../skeletons/senderSkeleton";

import {useUnread} from '../context/unReadedMessageContext'
import { ClientAuthContext } from '../context/clientAuthContext';
import { socket } from "../socket";
import { useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

const GetAllVendor  = () => {
  //const [vendors, setVendors] = React.useState([])
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const { unreadCounts, setUnreadCounts } = useUnread();
  //const [cursor, setCursor] = React.useState(null);
  //const [hasMore, setHasMore] = React.useState(true);
  //const [loading, setLoading] = React.useState(true);

  const queryClient = useQueryClient();

  const { client } = React.useContext(ClientAuthContext);
  
    const toggleSidebar = () => {
      setSidebarOpen(prev => !prev)
    }


  const fetchVendors = async () => {
    try {
      const data = await vendorService.getVendors();

      return data.items || data;
    } catch (error) {
      console.error('Error fetching vendors:', error);
      return [];
    }
  }

  const { data: vendors = [], isLoading: loading } = useQuery({
    queryKey: ["vendors"],
    queryFn: fetchVendors,
    enabled: !!client?.id,
    staleTime: 5 * 60 * 1000,
  });


  React.useEffect(() => {

  vendors.forEach(v => {
    const convId = `${client?.id}_${v._id}`;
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
{loading ? (
        [80, 120, 90, 100, 100, 70].map((width, index) => (
          <SenderSkeleton key={index} width={width}/>
          ))
        ) : (
    vendors.map((v, index) => {
      const conversationId = `${client.id}_${v._id}`;
      const unreadCount = unreadCounts[conversationId] || 0;

      return (
      <ListItem
  key={v._id}
  component={NavLink}
  to={`/messages/${v._id}`}
  sx={{
    '&.active': {
      backgroundColor: 'rgba(0,0,0,0.08)',
      fontWeight: 'bold',
      borderLeft: '4px solid green',
    }
  }}
  onClick={() => {
    const convId = `${client.id}_${v._id}`;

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
)}))}
    </Drawer>
  );
};

export default GetAllVendor;