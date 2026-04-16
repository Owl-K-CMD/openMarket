import React, { createContext, useContext, useEffect, useState } from "react";
import { socket } from "../socket";
import messageService from "../services/messageService";

const UnreadContext = createContext();

export const UnreadProvider = ({ children, userId, model }) => {
  const [unreadCounts, setUnreadCounts] = useState({});


  useEffect(() => {
    const fetchUnread = async () => {
      const res = await messageService.getUnreadCounts(userId, model);

      const mapped = {};
      res.forEach(item => {
        mapped[item._id] = item.count;
      });

      setUnreadCounts(mapped);
    };

    if (userId) { 
      fetchUnread();
    } else {
      console.log("No userId provided, skipping fetch");
    }
  }, [userId, model]);

  useEffect(() => {

    socket.on("unreadUpdate", ({ conversationId, count }) => {
  setUnreadCounts(prev => {
    const activeConversationId = window.location.pathname.split("/").pop();

if (conversationId === `${userId}_${activeConversationId}`) {
  return prev;
}

    return {
      ...prev,
      [conversationId]: (prev[conversationId] || 0) + count
    };
  });
});


    return () => socket.off("unreadUpdate");
  }, []);

const totalUnread = React.useMemo(() => {
  return Object.values(unreadCounts || {}).reduce(
    (sum, count) => sum + count,
    0
  );
}, [unreadCounts]);


React.useEffect(() => {
  if (!userId) {
    setUnreadCounts({});
  }
}, [userId]);

useEffect(() => {
  if (!userId) return;

  socket.emit("joinUserRoom", userId);

//  console.log("Joined room for user:", userId);

  return () => {
    socket.emit("leaveUserRoom", userId);
  };
}, [userId]);
  return (
    <UnreadContext.Provider value={{ unreadCounts, setUnreadCounts, totalUnread }}>
      {children}
    </UnreadContext.Provider>
  );
};

export const useUnread = () => useContext(UnreadContext);