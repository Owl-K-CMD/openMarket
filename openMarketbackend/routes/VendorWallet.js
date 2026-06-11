const express = require('express')
const vendorWalletRouter = express.Router();
const { creditVendorWallet } = require('../utils/vendorWallet');
const vendorWallet = require('../models/vendorWallet');
const Vendor = require('../models/vendor');
const { vendorWalletsLimiter } = require('../middleware/rateLimiter')


vendorWalletRouter.get('/wallet', vendorWalletsLimiter, async (req, res) => {
  try {
    const vendorId = req.query.vendorId;

    if (!vendorId) {
      return res.json(null);
    }

    const wallet = await vendorWallet.findOne({ vendor: vendorId })
    .populate('transactions.order');

    if (!wallet) {
          return res.json({
        balance: 0,
        transactions: []
      });
    }
    
    res.json(wallet);
  } catch (error) {
    console.error('Get wallet error:', error);
    res.status(500).json({ error: 'Failed to retrieve wallet' });
  }
});

vendorWalletRouter.delete('/deleteWallet/:vendorId', async (req, res) => {
  try {
    const vendorId = req.params.vendorId;
    await vendorWallet.findOneAndDelete({ vendor: vendorId });
    res.json({ message: 'Vendor wallet deleted successfully' });
  } catch (error) {
    console.error('Delete wallet error:', error);
    res.status(500).json({ error: 'Failed to delete wallet' });
  }
});

module.exports = vendorWalletRouter;