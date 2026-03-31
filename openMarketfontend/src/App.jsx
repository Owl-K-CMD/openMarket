import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import BuyerLayOut from "./buyerLayOut";
import BecomeSellerHome from "./forVendors/home";
import Footer from "./footer";

const App = () => {
  return (
    <>
    <Router>
      <Routes>

        <Route path="/become-seller/*" element={<BecomeSellerHome />} />

        {/* Buyer pages */}
        <Route path="/*" element={<BuyerLayOut />} />

      </Routes>
    </Router>
    <Footer />
    </>
  );
};

export default App;