const Commodities= require('../models/commodities');
const express = require('express');
const searchCommodityRouter = express.Router()
const config = require('../utils/config');
const { searchLimiter } = require('../middleware/rateLimiter')


searchCommodityRouter.get('/search',searchLimiter, async (req, res) => {
  try {
    const q = req.query.q

    const commodities = await Commodities.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ]
    })
    .populate('vendor')
    .populate('categoryId')

    res.json(commodities)

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Search error' })
  }
})
module.exports = searchCommodityRouter