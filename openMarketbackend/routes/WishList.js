const wishList = require('../models/wishList');
const WishList = require('../models/wishList');
const Express= require('express');
const WishListRouter= Express.Router();
const { wishListLimiter } = require('../middleware/rateLimiter')

WishListRouter.get('/getWishListById/:Id',wishListLimiter, async(req, res) =>{
  try{

    const wishList = await WishList.findById(req.params.Id)
    .select('client commodity vendor')
    .lean();

    if (!wishList) {
      return res.json(null)
    }

    res.json(wishList)
  } catch (err) {
    console.log('Error in getting wish list', err)
    res.status(500).json({ message: "Error fetching wishList" });
  }
})

WishListRouter.get('/gettingWishListByClient/:ClientId',wishListLimiter, async(req, res) => {
  try{
    const { ClientId } = req.params

    if(!ClientId) {
      return res.json('No client specified')
    }

    const wishList = await WishList.find({client: ClientId})
    .populate({
      path: 'client', select: 'name'})
    .populate({path: 'commodity', select: 'title'})
    .populate({path: 'vendor', select: 'name'})
    .populate({path: 'commodity', select: 'images'})
    .select('client commodity vendor')
    .lean()

    res.json(wishList)
  } catch(err) {
    console.log('Error in getting wish list', err)
    res.status(500).json({ message: "Error fetching wishList"})
  }
})

WishListRouter.get('/gettingWishListByVendor/:VendorId',wishListLimiter, async(req, res) => {
  try{
    const { VendorId } = req.params

    if(!VendorId) {
      return res.json('No vendor specified')
    }

    const wishList = await WishList.find({vendor: VendorId})
    .populate({path: 'client', select: 'name'})
    .populate({path: 'commodity', select: 'title'})
    .populate({path: 'vendor', select: 'name'})
    .populate({path: 'commodity', select: 'images' })
    .select('client commodity vendor')
    .lean();

    res.json(wishList)
  } catch(err) {
    res.status(500).json({ message: "Error fetching wishList"})
  }
})

WishListRouter.post('/postWishList',wishListLimiter, async(req, res) => {
  try{
    const { client, vendor, commodity } = req.body;
    if(!client) {}
    const newWishList = new WishList({
      client,
      vendor,
      commodity
    })

    const wishList = await newWishList.save()

    res.status(201).json(wishList)
  } catch (err){
    console.log('Error making wish list:', err)
    res.status(500).json({message: "Error posting wish list"})
  }
})

WishListRouter.delete('/deleteWishList/:wishListId',wishListLimiter, async (req, res) => {
  try{
    const { wishListId } = req.params;

    await WishList.findByIdAndDelete(wishListId);

    res.json({ message: 'Message deleted successfully' });
  }catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = WishListRouter;