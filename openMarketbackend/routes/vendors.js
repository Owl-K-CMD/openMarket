const Vendor= require('../models/vendor');
const express = require('express');
const vendorRouter = express.Router();
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const config = require('../utils/config');
const upload = require('../middleware/upload');
const uploadToS3  = require('../utils/uploadTos3');
const vendorWallet = require('../models/vendorWallet');
const { loginLimiter, signUpLimiter, getClientLimiter } = require('../middleware/rateLimiter')
const { sendVerificationEmail } = require("../services/emailServices");

const getVendorQuery = (filters = {}, lastVendorId) => {
  const query = { ...filters };

  if (lastVendorId) {
    query._id = { $lt: lastVendorId };
  }

  return query;
};

vendorRouter.get("/verify-email/:token", getClientLimiter, async (req, res) => {
    try {

      const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

      const vendor = await Vendor.findOne({ verificationToken: hashedToken });
      
      if (!vendor) {
        return res.status(400).json({ error: "Invalid verification token.", success: false });
      }

      vendor.emailVerified = true;
      vendor.verificationToken = undefined;

      await vendor.save();

      const vendorForToken = {
        id: vendor._id.toString(),
        email: vendor.email,
        name: vendor.name,
      }

      const token = jwt.sign(vendorForToken, config.JWT_SECRET, {expiresIn: '1h'})
      const refreshToken = jwt.sign(vendorForToken, config.JWT_SECRET_REFRESH, {expiresIn: '7d'})

      res.json({
        message: "Email verified successfully and logedIn.",
        success: true,
        token,
        refreshToken,
        vendor
        });
    } catch (error) {
      console.error("Email verification error:", error);
      res.status(500).json({ error: "Email verification failed" });
    }
  },
);

vendorRouter.get('/', async (req, res) => {
    try {
      const limit = Number(req.query.limit) || 20;
    const { lastVendorId } = req.query;
    
      const vendors = await Vendor.find(
        getVendorQuery({}, lastVendorId)
      )
      .limit(limit)
      .sort({ _id: 1 })
      .select('name email phoneNumber profilePicture _id')
      .lean();
        res.json({
          vendors,
          nextCursor: vendors.length > 0 ? vendors[vendors.length - 1]._id : null,
          hasMore: vendors.length === limit,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

vendorRouter.get('/:id', async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id)
      .populate({ path: 'vendorWallet', select: 'balance' })
      .select('name email phoneNumber profilePicture address')
      .lean();

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

vendorRouter.post('/signup', signUpLimiter, upload.single('profilePicture'), async (req, res) => {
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
    
          const verificationToken = crypto.randomBytes(32).toString("hex");
      const hashedVerificationToken = await crypto
        .createHash("sha256")
        .update(verificationToken)
        .digest("hex");

    const vendor = new Vendor({
      name,
      email,
      phoneNumber,
      password: hashedPassword,
      address,
      profilePicture: fileUrl,
      emailVerifified: false,
      verificationToken: hashedVerificationToken
    });

    const savedVendor = await vendor.save();
    
    const verificationLink = `${config.FRONTEND_URL}/become-seller/verify-email/${verificationToken}`;

      await sendVerificationEmail(email, verificationLink);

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


vendorRouter.post('/login', loginLimiter, async (req, res) => {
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
        if (!vendor.emailVerified) {
      console.warn(`Login attempt with unverified email: ${email}`);

            const verificationToken = crypto.randomBytes(32).toString("hex");
            const hashedVerificationToken = await crypto.createHash("sha256").update(verificationToken).digest("hex");
      
            vendor.verificationToken = hashedVerificationToken;
            await vendor.save();
      
            const verificationLink = `${config.FRONTEND_URL}/become-seller/verify-email/${verificationToken}`;
      
            await sendVerificationEmail(email, verificationLink);
      
            console.log("Verification email sent:", email);
            return res.status(403).json({error: "Email not verified. Please check your inbox.", success: false, });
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