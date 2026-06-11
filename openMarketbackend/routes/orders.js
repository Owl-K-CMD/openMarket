const express = require('express');
const orderRouter = express.Router();
const Order = require('../models/order');
const { getOrdersLimiter } = require('../middleware/rateLimiter');

orderRouter.get('/getOrderByClient/:clientId',getOrdersLimiter, async (req, res) => {
  try {
    const { clientId } = req.params;

    if (!clientId) {
      return res.status(404).json({ message: 'No client found'})
    }

    const orders = await Order.find({ client: clientId })
      .populate('items.commodity')
      .sort({ createdAt: -1 });

      if (!orders) {
        return res.status(404).json({ message: 'No order found'})
      }
    res.json(orders);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch client orders" });
  }
});

orderRouter.get('/getOrderById/:orderId',getOrdersLimiter, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId)
      .populate('items.commodity')
      .populate('client')
      .populate('vendor');

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);

  } catch (err) {
    res.status(500).json({ message: "Error fetching order" });
  }
});

orderRouter.get('/getOrderByVendor/:vendorId',getOrdersLimiter, async (req, res) => {
  try {
    const { vendorId } = req.params;

    const orders = await Order.find({ vendor: vendorId })
      .populate('items.commodity')
      .populate('client')
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch vendor orders" });
  }
});

module.exports = orderRouter;