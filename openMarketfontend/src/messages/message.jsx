import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MessageSkeleton from "../skeletons/messageSkeleton";
import { ClientAuthContext } from "../context/clientAuthContext";
import messageService from "../services/messageService";
import commodityService from "../services/commoditiesServices";
import SendMessage from "./sendMessage";
import { useParams } from "react-router-dom";
import { socket } from "../socket";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

const Message = () => {
  const { client } = React.useContext(ClientAuthContext);

  const [vendorId, setVendorId] = React.useState(null);
  const { commodityId, vendorId: vendorIdFromParams } = useParams();
  const queryClient = useQueryClient();

  const messagesContainerRef = React.useRef(null);

  const conversationId = client && vendorId ? `${client.id}_${vendorId}` : null;

  React.useEffect(() => {
    if (conversationId) {
      socket.emit("joinConversation", conversationId);
    } 
  }, [conversationId]);

  React.useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      if (msg.conversationId !== conversationId) return;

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
  )
    });


    return () => socket.off("receiveMessage");
  }, [conversationId, queryClient]);

  React.useEffect(() => {
    if (vendorIdFromParams) {
      setVendorId(vendorIdFromParams);
    }
  }, [vendorIdFromParams]);

  React.useEffect(() => {
    const fetchCommodity = async () => {
      try {
        const data = await commodityService.getCommodityById(commodityId);
        setVendorId(data.vendor);
      } catch (error) {
        console.error("Error fetching commodity:", error);
      }
    };

    if (commodityId) fetchCommodity();
  }, [commodityId]);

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
  });

  //const messages = data ? data.pages.flatMap((page) => page.items) : [];
  const messages = data ? data.pages.flatMap(page => page.items)
      .sort((a, b) =>new Date(a.createdAt) - new Date(b.createdAt)) : [];

  React.useEffect(() => {
    try {
      const container = messagesContainerRef.current;
        if (!container) return false;
          container.scrollTop = container.scrollHeight;
    } catch (error) {
      console.error("Error scrolling to bottom:", error);
    }
  }, [messages]);

  const handleScroll = () => {
    const container = messagesContainerRef.current;
    if (!container) return;
          if (container.scrollTop === 0 && hasNextPage) {
        fetchNextPage();
      }
  };

  const messageSenderModelIsClientStyle = {
    backgroundColor: "rgba(200, 200, 250, 0.6)",
    alignItems: "flex-end",
    alignSelf: "flex-end",
    borderRadius: "16px 16px 0 16px",
    maxWidth: "70%",
    padding: "8px",
    marginBottom: "8px",
    right: 0,
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
  };

  const messageSenderModelIsVendorStyle = {
    backgroundColor: "rgba(200, 250, 200, 0.6)",
    alignSelf: "flex-start",
    borderRadius: "16px 16px 16px 0",
    maxWidth: "70%",
    padding: "8px",
    marginBottom: "8px",
    wordBreak: "break-word",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
  };

  return (
    <Box
      component="div"
      sx={{
        //border: 1,
        borderColor: "red",
        width: { xs: "100%", md: "50%" },
      }}
    >
      <Box
      ref={messagesContainerRef}
      onScroll={handleScroll}
        sx={{
          border: 1,
          p: 2,
          flex: 1,
          borderRadius: 2,
          backgroundColor: "background.paper",
          borderColor: "grey.300",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          height: "70vh",
        }}
      >
        {isLoading || messages.length === 0 ?(
          [1, 2, ].map((item) => (
            <MessageSkeleton key={item} />
))
        ) : (
          <>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {messages.map((message) => (
                <Box
                  key={message._id || message.id}
                  sx={
                    message.senderModel === "Client"
                      ? messageSenderModelIsClientStyle
                      : messageSenderModelIsVendorStyle
                  }
                >
                  <Typography variant="subtitle2" color="primary" sx={{}}>
                    {message.sender.name}{" "}
                  </Typography>
                  <Typography variant="body1" sx={{ fontSize: "0.9rem", color: "text.primary", }}>
                    {message.text}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ pl: 1, fontSize: "0.55rem" }}>
                    {new Date(message.createdAt).toLocaleString()}
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Box>
            {messages.length === 0 && (
                <Box>Send text message to start conversation</Box>
              )
        }
      <Box>
        <SendMessage vendorId={vendorId} commodityId={commodityId} />
      </Box>
    </Box>
  );
};

export default Message;
