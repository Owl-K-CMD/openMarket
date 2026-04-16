import React from "react";
import { NavLink } from "react-router-dom";
import messageService from "../../services/messageService";
import { useParams } from "react-router-dom";
import { VendorAuthContext } from "../../context/vendorAuthContext";
import { Button, Box, Typography, List, ListItem, } from "@mui/material";
import Drawer from '@mui/material/Drawer';
import Badge from '@mui/material/Badge';
import { socket } from "../../socket";
import { useUnread } from "../../context/unReadedMessageContext";

const GetSender = () => {
  const [sender, setSender] = React.useState([]);
  const { senderId } = useParams();
  const { vendor } = React.useContext(VendorAuthContext);
  const [open, setOpen] = React.useState(true);
  const { unreadCounts, setUnreadCounts } = useUnread();


  const toggleDrawer = (value) => {
    setOpen(value);
  };

  React.useEffect(() => {
    const fetchSender = async () => {
      try {
        const data = await messageService.getMessagesByVendorId(vendor.id);
        const filtered = data.filter(msg => msg.senderModel === "Client");
        const unique = Array.from(
          new Map(filtered.map(msg => [msg.sender.id, msg])).values()
        );
        setSender(unique);
      } catch (error) {
        console.error("Error fetching sender:", error);
      }
    };

    if (vendor) fetchSender();
  }, [vendor]);

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.senderModel === "Client") {
        setSender(prev => {
          const exists = prev.find(s => s.sender.id === msg.sender.id)
          if (exists) return prev
          return [...prev, msg]
        })
      }
    })

    return () => socket.off("receiveMessage")
  }, [])

  React.useEffect(() => {
    if (senderId) {
      setOpen(false);
    }
  }, [senderId]);

React.useEffect(() => {
  console.log("All unreadCounts:", unreadCounts);
  console.log("Available conversation IDs:", Object.keys(unreadCounts));
  
  sender.forEach(s => {
    const convId = `${s.sender.id}_${vendor.id}`;
    console.log(`Sender ${s.sender.name} - ConvId: ${convId} - Unread: ${unreadCounts[convId] || 0}`);
  });
}, [unreadCounts, sender, vendor]);
  return (
    <Box>
      <Button onClick={() => toggleDrawer(true)}>Open</Button>

      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        ModalProps={{
          keepMounted: true,
          disablePortal: true,
        }}
        sx={{
          position: 'relative',
          '& .MuiDrawer-paper': {
            position: 'relative',
            width: 250,
            backgroundColor: 'rgb(13, 31, 26)',
          },
        }}
      >
        {!Array.isArray(sender) || sender.length === 0 ? (
          <Typography>No sender found.</Typography>
        ) : (
          <List>
            {sender.map((s, index) => {
              const conversationId = `${s.sender.id}_${vendor.id}`;
              const unreadCount = unreadCounts[conversationId] || 0;
              console.log(`Conversation ${conversationId} unread count:`, unreadCount);
              
              return (
                <ListItem
                  key={s.id}
                  sx={{
                    '&.active': {
                    backgroundColor: 'rgba(0,0,0,0.08)',
                    fontWeight: 'bold',
                    borderLeft: '4px solid green',
                    },}}
                  component={NavLink}
                  to={`/become-seller/messages/${s.sender.id}`}
                  onClick={() => {
                    const convId = `${s.sender.id}_${vendor.id}`;
                    console.log("Marking as read:", convId);
                    
                    setUnreadCounts(prev => ({
                      ...prev,
                      [convId]: 0
                    }));

                    socket.emit("markAsRead", {
                      conversationId: convId,
                      userId: vendor.id
                    });
                    setOpen(false);
                  }}
                >
                  <Badge 
                    badgeContent={unreadCount} 
                    color="primary"
                    showZero={false}
                  >
                    <Typography sx={{ color: 'rgba(118, 185, 154, 1)' }}>
                      {index + 1} . {s.sender.name}
                    </Typography>
                  </Badge>
                </ListItem>
              );
            })}
          </List>
        )}
      </Drawer>
    </Box>
  );
};

export default GetSender;