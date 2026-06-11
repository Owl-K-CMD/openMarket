const Cart = require('../models/cart');
const Order = require('../models/order');
const express = require('express');
const checkoutRouter = express.Router();
const mongoose = require('mongoose');
const Flutterwave = require('flutterwave-node-v3');
const { creditVendorWallet } = require('../utils/vendorWallet');
const { checkoutLimiter } = require('../middleware/rateLimiter');

const flw = new Flutterwave(process.env.FLUTTERWAVE_PUBLIC_KEY, process.env.FLUTTERWAVE_SECRET_KEY);


checkoutRouter.post('/checkout', checkoutLimiter, async (req, res) => {
  try {
    const { clientId, email, name } = req.body;

    if (!clientId) {
      return res.status(400).json({ message: 'clientId is required' });
    }

    const clientObjectId = new mongoose.Types.ObjectId(clientId);
    const cartItems = await Cart.find({ client: clientObjectId });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const grouped = {};
    let grandTotal = 0;

    for (const item of cartItems) {
      const vendorId = item.vendor.toString();

      if (!grouped[vendorId]) grouped[vendorId] = [];

      grouped[vendorId].push({
        commodity: item.commodity,
        quantity: item.count,
        unitPrice: item.unitPrice
      });

      grandTotal += item.unitPrice * item.count;
    }

    const createdOrders = [];

    for (const vendorId in grouped) {
      const items = grouped[vendorId];

      const totalAmount = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );

      const order = await Order.create({
        client: clientObjectId,
        vendor: new mongoose.Types.ObjectId(vendorId),
        items,
        totalAmount,
        status: 'pending'
      });

      createdOrders.push(order);
    }

    const tx_ref = "tx-" + Date.now();

    await Order.updateMany(
      { _id: { $in: createdOrders.map(o => o._id) } },
      { paymentRef: tx_ref }
    );


    res.json({
      tx_ref,
      amount: grandTotal,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Checkout failed' });
  }
});

checkoutRouter.post('/payment/webhook', async (req, res) => {
  try {
    const payload = req.body;

    const txId = payload.data.id;

    const verify = await flw.Transaction.verify({ id: txId });

    if (verify.data.status !== "successful") {
      //const tx_ref = verify.data.tx_ref;
      //await Order.updateMany(
       // { paymentRef: tx_ref },
        //{ status: "paid", paidAt: new Date() }
      //);
      return res.sendStatus(200);
    }
    const tx_ref = verify.data.tx_ref;

    const order = await Order.find({ paymentRef: tx_ref });

    if (!order.length) {
      return res.sendStatus(200);
    }

    if (order.every(o => o.status === "paid")) {
      return res.sendStatus(200);
    }

    for (const o of order) {
      o.status = "paid";
      o.paidAt = new Date();
      o.isPaid = true;
      await o.save();
    await creditVendor(order);
    }

    await creditVendors(order);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

module.exports = checkoutRouter;