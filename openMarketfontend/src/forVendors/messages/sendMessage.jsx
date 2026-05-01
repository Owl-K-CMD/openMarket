import React, { useContext } from "react";
import { TextField, Box, Button } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { VendorAuthContext } from "../../context/vendorAuthContext";
import { socket } from "../../socket";
import { useUnread } from "../../context/unReadedMessageContext";

const SendMessage = ({ receiver, commodityId, conversationId }) => {
  const { vendor } = useContext(VendorAuthContext);
  const { setUnreadCounts } = useUnread();
  const [text, setText] = React.useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const payload = {
      sender: vendor.id,
      senderModel: "Vendor",
      receiver: receiver,
      receiverModel: "Client",
      text: text,
      attachments: [],
      conversationId: conversationId,
      commodity: commodityId,
    };

    console.log("Sending message:", payload);

    // Emit via socket
    socket.emit("sendMessage", payload);

    // Reset unread count for this conversation
    setUnreadCounts((prev) => ({
      ...prev,
      [conversationId]: 0,
    }));

    setText("");
  };

  return (
    <Box>
      <form
        onSubmit={handleSubmit}
        style={{
          position: "sticky",
          bottom: 0,
          display: "flex",
          flexDirection: "row",
          width: "100%",
          borderRadius: "4px",
          //padding: "8px",
        }}
      >
        <TextField
          label="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          fullWidth
          multiline
          rows={3}
          sx={{
            border: "none",
            borderRadius: "4px",
            backgroundColor: "rgb(240, 240, 240)",
          }}
        />
        <Button type="submit">
          <SendIcon />
        </Button>
      </form>
    </Box>
  );
};

export default SendMessage;
