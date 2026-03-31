const Commodities= require('../models/commodities');
const express = require('express');
const commodityRouter = express.Router()
const config = require('../utils/config');
const upload = require('../middleware/upload');
const uploadToS3  = require('../utils/uploadTos3');

commodityRouter.get('/', async (req, res) => {
    try {
        const commodities = await Commodities.find()
        .populate('categoryId', 'name');
        res.json(commodities);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

commodityRouter.get('/vendor/:vendorId', async (req, res) => {
    try {
        const commodities = await Commodities.find({ vendor: req.params.vendorId });
        if (commodities.length < 1) {
            return res.status(404).json({ message: 'No commodities found for this vendor' });
        }
        res.json(commodities);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
commodityRouter.get('/category/:categoryId', async (req, res) => {
  try {
    const commodities = await Commodities
      .find({ categoryId: req.params.categoryId })
      .populate('categoryId', 'name');

    if (commodities.length === 0) {
      return res.json(commodities)
    }

    res.json(commodities);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

commodityRouter.get('/:id', async (req, res) => {
    try {
        const commodity = await Commodities.findById(req.params.id);
        if (!commodity) {
            return res.json(commodity);
        }
        res.json(commodity);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

commodityRouter.post('/addCommodity', upload.array('images', 10), async (req, res) => {
    try {
    const { title, unitPrice, description, vendor, categoryId, attributes, stock, createdAt } = req.body
    if (!title || !unitPrice || !description || !vendor || !attributes) {
    return res.status(400).send({ error: 'All field are required.' })
    }

    if (!req.files || req.files.length === 0) {
  return res.status(400).send({ error: 'Image is required.' });
}

const fileUrls = await Promise.all(
  req.files.map(file => uploadToS3(file))
);

    const commodity = new Commodities({
    title,
    unitPrice,
    description,
    vendor,
    categoryId,
    attributes,
    images: fileUrls,
    stock,
    createdAt
});


    const savedCommodity = await commodity.save()
    const commodityForResponse = { image: savedCommodity.images, title: savedCommodity.title,
        unitPrice: savedCommodity.unitPrice, description: savedCommodity.description,
        vendor: savedCommodity.vendor, categoryId: savedCommodity.categoryId, 
        attributes: savedCommodity.attributes, id: savedCommodity.id,
        createdAt: savedCommodity.createdAt, stock: savedCommodity.stock }

    res.status(201).json(commodityForResponse)
    } catch (err) {
        console.error('Error adding commodity:', err);
        res.status(500).json({ message: err.message });

    }
})

commodityRouter.delete('/:id', async (req, res) => {
    try {
        const deletedCommodity = await Commodities.findByIdAndDelete(req.params.id);
        if (!deletedCommodity) {
            return res.status(404).json({ message: 'Commodity not found' });
        }
        res.json({ message: 'Commodity deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = commodityRouter