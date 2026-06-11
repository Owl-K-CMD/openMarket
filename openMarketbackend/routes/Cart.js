const Cart= require('../models/cart');
const express = require('express');
const cartRouter = express.Router()
const config = require('../utils/config');
const Commodities = require('../models/commodities')
const Order = require('../models/order');
const mongoose = require('mongoose');
const { getCartLimiter, updateCartLimiter,  } = require('../middleware/rateLimiter');
const redisCrient = require('../utils/redis');

cartRouter.get('/getCartByClient/:client', getCartLimiter, async(req, res) => {
  try {

    const cachedKey = `cart:client:${req.params.client}`;
    const cachedCart = await redisCrient.get(cachedKey);

    if (cachedCart) {
      console.log('Serving cart from cache');
      return res.json(JSON.parse(cachedCart));
    }
    const response = await Cart.find({ client: req.params.client })
    .populate({
      path: 'commodity',
      select: 'title unitPrice quantity',
    })
    .select('commodity unitPrice count')
    .lean();
    await redisCrient.set(cachedKey, JSON.stringify(response), 'EX', 3600);
    res.json(response)
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
})
/*
cartRouter.get('/getCartByVendor/:vendor', getCartLimiter, async (req, res) => {
  try {
    const response = await Cart.find({ vendor: req.params.vendor })
      .populate({
      path: 'commodity',
      select: 'title unitPrice quantity',
      });

      .select('commodity unitPrice count')

    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});
*/

cartRouter.post('/addToCart', updateCartLimiter, async (req, res) => {
  try {
    const { clientId, commodityId } = req.body;

    if (!clientId || !commodityId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const clientObjectId = new mongoose.Types.ObjectId(clientId);
    const commodityObjectId = new mongoose.Types.ObjectId(commodityId);

    const cachedKey = `cart:client:${clientId}`;

    const commodity = await Commodities.findById(commodityObjectId)
    .select('vendor unitPrice');

    if (!commodity) {
      return res.status(404).json({ message: 'Commodity not found' });
    }

    const existingInCart = await Cart.findOneAndUpdate({
      client: clientObjectId,
      commodity: commodityObjectId
    },
    {
      $inc: {
        count: 1
      }
    },
    {
      after: true
    }
    );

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

module.exports = cartRouter