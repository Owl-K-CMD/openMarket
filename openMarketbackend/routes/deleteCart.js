const Cart= require('../models/cart');
const express = require('express');
const cartRouterDelete = express.Router()
const { deleteCartLimiter } = require("../middleware/rateLimiter")

cartRouterDelete.delete('/deleteById/:id', deleteCartLimiter, async(req, res) => {
  try {
    const cartToDelete = await Cart.findByIdAndDelete(req.params.id);
        if (!cartToDelete) {
            return res.status(404).json({ message: 'Cart not found' });
        }
        res.status(204).json({ message: 'Cart deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

module.exports=cartRouterDelete