import React from "react";

export const ClientAuthContext = React.createContext();

export const ClientAuthProvider = ({ children }) => {

  const [client, setClient] = React.useState(null);

  React.useEffect(() => {
    const storedClient = localStorage.getItem("currentClient");

    if (storedClient) {
      try {
        setClient(JSON.parse(storedClient));
      } catch (error) {
        console.error("Invalid client data");
      }
    }
  }, []);

  const login = (clientData, token, refreshToken) => {
  localStorage.setItem("currentClient", JSON.stringify(clientData));
  localStorage.setItem("clientToken", token);
  localStorage.setItem("clientRefreshToken", refreshToken);
  setClient(clientData);
};

  const logout = () => {
    localStorage.removeItem("currentClient");
    localStorage.removeItem("clientToken");
    setClient(null);
  };

  return (
    <ClientAuthContext.Provider value={{ client, login, logout }}>
      {children}
    </ClientAuthContext.Provider>
  );
};