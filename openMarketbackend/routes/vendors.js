const Vendor= require('../models/vendor');
const express = require('express');
const vendorRouter = express.Router();
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const config = require('../utils/config');
const upload = require('../middleware/upload');
const uploadToS3  = require('../utils/uploadTos3');

vendorRouter.get('/', async (req, res) => {
    try {
        const vendors = await Vendor.find();
        res.json(vendors);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

vendorRouter.post('/signup', upload.single('profilePicture'), async (req, res) => {
  try {
    const { name, email, phoneNumber, password, address } = req.body;

    if (!name || !email || !phoneNumber || !password || !address) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Profile picture is required.' });
    }

    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ error: 'Vendor already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const fileUrl = await uploadToS3(req.file);

    const vendor = new Vendor({
      name,
      email,
      phoneNumber,
      password: hashedPassword,
      address,
      profilePicture: fileUrl
    });

    const savedVendor = await vendor.save();

    const vendorForToken = {
      id: savedVendor._id.toString(),
      name: savedVendor.name,
      email: savedVendor.email
    };

    const token = jwt.sign(vendorForToken, config.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(vendorForToken, config.JWT_SECRET_REFRESH, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Vendor created successfully',
      token,
      refreshToken,
      vendor: savedVendor
    });

  } catch (error) {
    console.error('Signup vendor error:', error);
    res.status(500).json({ error: 'Signup failed' });
  }
});

vendorRouter.post('/login', async (req, res) => {
  try {
    const { email, password, phoneNumber } = req.body;

    if (!email || !password || !phoneNumber) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(400).json({ error: 'Incorrect data.' });
    }

    if (vendor.phoneNumber !== phoneNumber) {
      return res.status(400).json({ error: 'Incorrect data.' });
    }

    const isPasswordValid = await bcrypt.compare(password, vendor.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: 'Incorrect data.' });
    }

    const vendorForToken = {
      id: vendor._id.toString(),
      name: vendor.name,
      email: vendor.email
    };

    const token = jwt.sign(vendorForToken, config.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(vendorForToken, config.JWT_SECRET_REFRESH, { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      refreshToken,
      vendor
    });

  } catch (error) {
    console.error('Login vendor error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});
module.exports = vendorRouter;