import React from "react";

export const VendorAuthContext = React.createContext();

export const VendorAuthProvider = ({ children }) => {

  const [vendor, setVendor] = React.useState(null);

  React.useEffect(() => {
    const storedVendor = localStorage.getItem("currentVendor");

    if (storedVendor) {
      try {
        setVendor(JSON.parse(storedVendor));
      } catch (error) {
        console.error("Invalid vendor data");
      }
    }
  }, []);

  const login = (vendorData, token) => {
    localStorage.setItem("currentVendor", JSON.stringify(vendorData));
    localStorage.setItem("vendorToken", token);
    setVendor(vendorData);
  };

  const logout = () => {
    localStorage.removeItem("currentVendor");
    localStorage.removeItem("vendorToken");
    setVendor(null);
  };

  return (
    <VendorAuthContext.Provider value={{ vendor, login, logout }}>
      {children}
    </VendorAuthContext.Provider>
  );
};