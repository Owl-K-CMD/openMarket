const wishList = require('../models/wishList');
const WishList = require('../models/wishList');
const Express= require('express');
const WishListRouter= Express.Router();

WishListRouter.get('/getWishListById/:Id', async(req, res) =>{
  try{

    const wishList = await WishList.findById(req.params.Id)

    if (!wishList) {
      return res.json(null)
    }

    res.json(wishList)
  } catch (err) {
    console.log('Error in getting wish list', err)
    res.status(500).json({ message: "Error fetching wishList" });
  }
})

WishListRouter.get('/gettingWishListByClient/:ClientId', async(req, res) => {
  try{
    const { ClientId } = req.params

    if(!ClientId) {
      return res.json('No client specified')
    }

    const wishList = await WishList.find({client: ClientId})
    .populate('client', 'name')
    .populate('commodity', 'title')
    .populate('vendor', 'name')
    .populate('commodity', 'images')

    res.json(wishList)
  } catch(err) {
    console.log('Error in getting wish list', err)
    res.status(500).json({ message: "Error fetching wishList"})
  }
})

WishListRouter.get('/gettingWishListByVendor/:VendorId', async(req, res) => {
  try{
    const { VendorId } = req.params

    if(!VendorId) {
      return res.json('No vendor specified')
    }

    const wishList = await WishList.find({vendor: VendorId})
    .populate('client', 'name')
    .populate('commodity', 'title')
    .populate('vendor', 'name')
    .populate('commodity', 'images')

    res.json(wishList)
  } catch(err) {
    res.status(500).json({ message: "Error fetching wishList"})
  }
})

WishListRouter.post('/postWishList', async(req, res) => {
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

WishListRouter.delete('/deleteWishList/:wishListId', async (req, res) => {
  try{
    const { wishListId } = req.params;

    await WishList.findByIdAndDelete(wishListId);

    res.json({ message: 'Message deleted successfully' });
  }catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = WishListRouter;