import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MessageSkeleton from "../../skeletons/messageSkeleton";
import { VendorAuthContext } from "../../context/vendorAuthContext";
import messageService from "../../services/messageService";
import { useParams } from "react-router-dom";
import SendMessage from "./sendMessage";
import { socket } from "../../socket";
import { useUnread } from "../../context/unReadedMessageContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

const GetMessage = () => {
  const { vendor } = React.useContext(VendorAuthContext);
  const queryClient = useQueryClient();
  const { clientId, commodityId } = useParams();
  const { setUnreadCounts } = useUnread();

  const messagesContainerRef = React.useRef(null);

  const conversationId = React.useMemo(() => {
    if (!vendor || !clientId) return null;
    return `${clientId}_${vendor.id}`;
  }, [clientId, vendor]);

  React.useEffect(() => {
    if (conversationId) {
      socket.emit("joinConversation", conversationId);
      console.log("Joined conversation:", conversationId);
    }
  }, [conversationId]);

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.conversationId !== conversationId) {
        return;
      }
      queryClient.setQueryData(
    ["messages", conversationId],
    (oldData) => {
      if (!oldData) return oldData;

      return {
        ...oldData,
        pages: oldData.pages.map((page, index) =>
          index === 0
            ? {
                ...page,
                items: [...page.items.filter(
                  item => (item._id || item.id) !== (msg._id || msg.id)), msg],
              }
            : page
        ),
      };
    }
  );
    });

    return () => socket.off("receiveMessage");
  }, [conversationId, queryClient]);

  const {data, fetchNextPage, hasNextPage, isLoading} = useInfiniteQuery({
    queryKey: ["messages", conversationId],
    queryFn: async ({ pageParam = null }) => {
      if (!conversationId) return { items: [], nextCursor: null, hasMore: false };

      const response = await messageService.getMessagesByConversationId( conversationId, pageParam,);

      const sortedMessages = {
        ...response,
        items: [...response.items].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      };
      return sortedMessages;
    },
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.nextCursor : null;
    },
    enabled: !!conversationId,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  })

  const messages = data ? data.pages.flatMap((page) => page.items) : [];

  if (!messages) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" color="textSecondary">
          No messages found
        </Typography>
      </Box>
    );
  }

  const firstUnreadMessage = messages.find((msg) => !msg.read && msg.receiverModel === "Vendor");
  
  React.useEffect(() => {
    try {
      const container = messagesContainerRef.current;

      if (container) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }
    } catch (error) {
      console.error("Error scrolling to bottom:", error);
    }
  }, [messages]);

  if (!conversationId) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" color="textSecondary">
          No client selected
        </Typography>
      </Box>
    );
  }
  const messageSenderModelIsClientStyle = {
    backgroundColor: "rgba(10, 20, 12, 0.6)",
    alignSelf: "flex-end",
    borderRadius: "16px 16px 0 16px",
    width: "70%",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
    p: 1,
    mb: "8px",
    right: 0,
  };

  const messageSenderModelIsVendorStyle = {
    backgroundColor: "rgba(13, 20, 20, 0.6)",
    alignSelf: "flex-start",
    borderRadius: "16px 16px 16px 0",
    width: "70%",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
    p: 1,
    mb: "8px",
  };

  return (
    <Box
      component="div"
      sx={{
        maxWidth: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box
      ref={messagesContainerRef}
        sx={{
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
          maxHeight: "70vh",
        }}
      >
        {isLoading || messages.length === 0 ? (
          [1, 2, 3, 4].map((item) => (
            <MessageSkeleton key={item} item= {item} />
          ))) : (
          
          messages.map((message) => {
            return (
              <Box
                key={message._id || message.id}
                sx={
                  message.senderModel === "Client"
                    ? messageSenderModelIsClientStyle
                    : messageSenderModelIsVendorStyle
                }
              >
                
                <Typography
                  variant="subtitle2"
                  sx={{ color: "rgb(118, 185, 154)" }}
                >
                  {message.sender?.name}
                </Typography>
                <Typography sx={{ py: 1, whiteSpace: "nolmal" }}>
                  {message.text}
                </Typography>
                <Typography variant="caption" sx={{ color: "rgb(90, 90, 90)" }}>
                  {new Date(message.createdAt || message.timestamp).toLocaleString()}
                </Typography>
              
              </Box>
            );
          })      
              
        )}
      </Box>
      <Box sx={{ width: "100%" }}>
        {conversationId && (
          <SendMessage
            receiver={clientId}
            commodityId={commodityId}
            conversationId={conversationId}
          />
        )}
      </Box>
    </Box>
  );
};

export default GetMessage;
