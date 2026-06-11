const express = require('express')
const testWalletRouter = express.Router();
const VendorWallet = require('../models/vendorWallet');
const { creditVendorWallet } = require('../utils/vendorWallet');
const Order = require('../models/order');

testWalletRouter.post('/test-credit', async (req, res) => {
  try {
    const orders = await Order.find();

    if (orders.length === 0) {
      return res.json({ message: "No orders found" });
    }

    for (const order of orders) {
      // simulate "paid"
      order.status = "paid";
      order.isPaid = true;
      order.paidAt = new Date();

      await order.save();

      // 🔥 simulate payment success
      await creditVendorWallet(order);
    }

    res.json({ message: "All orders credited successfully" });
  } catch (err) {
    console.error('Error in test credit route:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = testWalletRouter;