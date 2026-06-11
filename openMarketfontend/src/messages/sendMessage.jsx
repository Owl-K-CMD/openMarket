import React, { useContext } from "react";
import { TextField, Box, Button } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { ClientAuthContext } from "../context/clientAuthContext";
import { useUnread } from "../context/unReadedMessageContext";
import messageService from "../services/messageService";
import { socket } from "../socket";

const SendMessage = ({ vendorId, commodityId }) => {
  const { client } = useContext(ClientAuthContext);
  const { setUnreadCounts } = useUnread();
  const [text, setText] = React.useState("");
  const [messageData, setMessageData] = React.useState({
    senderId: client ? client.id : null,
    recipientId: vendorId,
    content: "",
  });

  React.useEffect(() => {
    if (vendorId) {
      setMessageData((prev) => ({
        ...prev,
        recipientId: vendorId,
      }));
    }
  }, [vendorId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Handle submit called ");
    try {
      const payload = {
        sender: client.id,
        senderModel: "Client",

        receiver: vendorId,
        receiverModel: "Vendor",

        text: text,
        attachments: [],

        conversationId: `${client.id}_${vendorId}`,
        commodity: commodityId,
      };

      console.log("Payload for sending message:", payload);
      const conversationId = `${client.id}_${vendorId}`;
      //const response = //await messageService.sendMessage(payload)
      
      console.log("conversationID:", conversationId);
        socket.emit("sendMessage", payload);

      setUnreadCounts((prev) => ({
        ...prev,
        [conversationId]: 0,
      }));

      setText("");
    } catch (error) {
      console.error(error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        console.log("Error message from server:", error.response.data.message);
      }
    }
  };
  //console.log("Socket connected:", socket.connected);
  return (
    <Box  sx={{position: 'sticky', bottom: 0, backgroundColor: "background.paper",}}>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "row",
          minWidth: "100%",
          border: "1px solid rgb(204, 204, 204)",
          borderRadius: "4px",
        }}
      >
        <TextField
          label="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          fullWidth
          multiline
          rows={2}
          sx={{ border: "none" }}
        />

        <Button type="submit">
          <SendIcon />{" "}
        </Button>
      </form>
    </Box>
  );
};

export default SendMessage;
