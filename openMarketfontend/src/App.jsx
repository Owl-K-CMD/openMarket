import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import BuyerLayOut from "./buyerLayOut";
import BecomeSellerHome from "./forVendors/home";
import Footer from "./footer/footer";

import { ClientAuthContext } from "./context/clientAuthContext";
import { UnreadProvider } from "./context/unReadedMessageContext";
import { socket } from "./socket";

const App = () => {
  const { client } = React.useContext(ClientAuthContext);

  React.useEffect(() => {
    if (client?.id) {
      socket.emit("userOnline", { userId: client.id });
    } else {
      console.log("No client registered online:" )
    }
  }, [client]);

  return (
    <Router>
      <UnreadProvider userId={client?.id} model="Client">
        
        <Routes>
          <Route path="/become-seller/*" element={<BecomeSellerHome />} />

          <Route path="/*" element={ client ? (<BuyerLayOut />
              ) : (
                //<div>Loading...</div>
                <BuyerLayOut />
              )
            }
          />
        </Routes>

        <Footer />
      </UnreadProvider>
    </Router>
  );
};

export default App;