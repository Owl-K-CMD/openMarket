const Cart= require('../models/cart');
const express = require('express');
const cartRouter = express.Router()
const config = require('../utils/config');
const Commodities = require('../models/commodities')
const Order = require('../models/order');

cartRouter.get('/getCartByClient/:client', async(req, res) => {
  try {
    const response = await Cart.find({ client: req.params.client })
    .populate('commodity')
    res.json(response)
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
})
/*
cartRouter.get('/getCartByVendor/:vendor', async (req, res) => {
  try {
    const response = await Cart.find({ vendor: req.params.vendor })
      .populate('commodity');

    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});
*/
const mongoose = require('mongoose');

cartRouter.post('/addToCart', async (req, res) => {
  try {
    const { clientId, commodityId } = req.body;

    if (!clientId || !commodityId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const clientObjectId = new mongoose.Types.ObjectId(clientId);
    const commodityObjectId = new mongoose.Types.ObjectId(commodityId);

    const commodity = await Commodities.findById(commodityObjectId);

    if (!commodity) {
      return res.status(404).json({ message: 'Commodity not found' });
    }

    const existingInCart = await Cart.findOne({
      client: clientObjectId,
      commodity: commodityObjectId
    });

    if (existingInCart) {
      existingInCart.count += 1;
      await existingInCart.save();

      return res.json(existingInCart);
    }

    const cart = new Cart({
      client: clientObjectId,
      vendor: commodity.vendor,
      commodity: commodityObjectId,
      unitPrice: commodity.unitPrice,
      count: 1
    });

    const savedCart = await cart.save();

    res.status(201).json(savedCart);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add to cart' });
  }
});

cartRouter.post('/checkout', async (req, res) => {
  try {
    const { clientId } = req.body;

    if (!clientId) {
      return res.status(400).json({ message: 'clientId is required' });
    }

    const clientObjectId = new mongoose.Types.ObjectId(clientId);

    const cartItems = await Cart.find({ client: clientObjectId });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const grouped = {};

    for (const item of cartItems) {
      const vendorId = item.vendor.toString();

      if (!grouped[vendorId]) {
        grouped[vendorId] = [];
      }

      grouped[vendorId].push({
        commodity: item.commodity,
        quantity: item.count,
        unitPrice: item.unitPrice
      });
    }

    for (const vendorId in grouped) {
      const items = grouped[vendorId];

      const totalAmount = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );

      await Order.create({
        client: clientObjectId,
        vendor: new mongoose.Types.ObjectId(vendorId),
        items,
        totalAmount,
        status: 'pending'
      });
    }

    await Cart.deleteMany({ client: clientObjectId });

    res.json({ message: 'Orders created successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Checkout failed' });
  }
});

module.exports = cartRouter