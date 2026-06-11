import React from "react";
import { NavLink } from "react-router-dom";
import messageService from "../../services/messageService";
import SenderSkeleton from "../../skeletons/senderSkeleton"
import { useParams } from "react-router-dom";
import { VendorAuthContext } from "../../context/vendorAuthContext";

import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Drawer from "@mui/material/Drawer";
import Badge from "@mui/material/Badge";
import Skeleton from "@mui/material/Skeleton";

import { socket } from "../../socket";
import { useUnread } from "../../context/unReadedMessageContext";
import { useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

const GetSender = () => {
  const queryClient = useQueryClient();
  const { senderId } = useParams();
  const { vendor } = React.useContext(VendorAuthContext);
  const [open, setOpen] = React.useState(true);
  const { unreadCounts, setUnreadCounts } = useUnread();

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  const fetchSenders = async () => {
    const data = await messageService.getMessagesByVendorId(vendor.id);
    const messages = data.items || [];

    const filtered = messages.filter((msg) => msg.senderModel === "Client");

    const unique = Array.from(
      new Map(filtered.map((msg) => [msg.sender.id, msg])).values(),
    );

    return unique;
  };

  const { data: sender = [], isLoading } = useQuery({
    queryKey: ["senders", vendor?.id],
    queryFn: fetchSenders,
    enabled: !!vendor?.id,
    staleTime: 5 * 60 * 1000,
  });

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.senderModel === "Client") {
        queryClient.setQueryData(["senders", vendor?.id], (oldData = []) => {
          const exists = oldData.find((s) => s.sender.id === msg.sender.id);

          if (exists) return oldData;

          return [...oldData, msg];
        });
      }
    });

    return () => socket.off("receiveMessage");
  }, []);

  React.useEffect(() => {
    if (senderId) {
      setOpen(false);
    }
  }, [senderId]);

  React.useEffect(() => {

    sender.forEach((s) => {
      const convId = `${s.sender._id}_${vendor.id}`;
    });
  }, [unreadCounts, sender, vendor]);

  if (isLoading) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography>Loading senders...</Typography>
      </Box>
    );
  }

  return (
    <>
      <Box>
        <Button onClick={toggleDrawer} sx={{}}>
          {open ? "Close Senders" : "Open Senders"}
        </Button>
      </Box>
      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        ModalProps={{
          disablePortal: true,
        }}
        sx={{
          position: "relative",
          "& .MuiDrawer-paper": {
            position: "relative",
            backgroundColor: "rgb(13, 31, 26)",
          },
        }}
      >
        {isLoading ? (
          [121, 92, 113, 120].map((width, index) => (
            <SenderSkeleton key={index} width= {width} />
            ))) : (
          <List>
            {sender.map((s, index) => {
              const conversationId = `${s.sender._id}_${vendor.id}`;
              const unreadCount = unreadCounts[conversationId] || 0;

              return (
                <>
                  <Typography>Message Senders</Typography>
                  <ListItem
                    key={s._id ||s.id}
                    sx={{
                      //display: { xs: 'none', md: 'flex' },
                      textDecoration: "none",
                      color: "rgb(118, 185, 154)",
                      "&.active": {
                        backgroundColor: "rgba(0,0,0,0.08)",
                        fontWeight: "bold",
                        borderLeft: "4px solid green",
                      },
                    }}
                    component={NavLink}
                    to={`/become-seller/messages/${s.sender._id}`}
                    onClick={() => {
                      const convId = `${s.sender._id || s.sender.id}_${vendor.id}`;
                      console.log("Marking as read:", convId);

                      setUnreadCounts((prev) => ({
                        ...prev,
                        [convId]: 0,
                      }));

                      socket.emit("markAsRead", {
                        conversationId: convId,
                        userId: vendor.id,
                      });
                      setOpen(false);
                    }}
                    onClose={toggleDrawer}
                  >
                    <Badge
                      badgeContent={unreadCount}
                      color="primary"
                      showZero={false}
                    >
                      <Typography sx={{ color: "rgba(118, 185, 154, 1)" }}>
                        {index + 1} . {s.sender.name}
                      </Typography>
                    </Badge>
                  </ListItem>
                </>
              );
            })}
          </List>
        )}
      </Drawer>
    </>
  );
};

export default GetSender;

/*
(
              !Array.isArray(sender) || sender.length === 0 ? (
          <>
            <Typography>No sender found.</Typography>

            <Button onClick={toggleDrawer}>Close</Button>
          </>
          )
        ) :*/