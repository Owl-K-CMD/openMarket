const Commodities= require('../models/commodities');
const express = require('express');
const searchCommodityRouter = express.Router()
const config = require('../utils/config');

searchCommodityRouter.get('/search', async (req, res) => {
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

    const query = q.toLowerCase()

    const filtered = commodities.filter(c => {
      const titleMatch = c.title?.toLowerCase().includes(query)
      const vendorMatch = c.vendor?.name?.toLowerCase().includes(query)
      const categoryMatch = c.categoryId?.name?.toLowerCase().includes(query)

      return titleMatch || vendorMatch || categoryMatch
    })

    res.json(filtered)

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Search error' })
  }
})
module.exports = searchCommodityRouter