var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const connectDB = require('./utils/db');
const cors = require('cors');

var indexRouter = require('./routes/index');
var clientsRouter = require('./routes/Clients');
const vendorRouter = require('./routes/vendors');
const getCommodityRouter = require('./routes/commodities/getCommodities');
const commodityRouter = require('./routes/commodities/postCommodities');
const searchCommoditiesRouter = require('./routes/SearchCommodity')
const categoryRouter = require('./routes/category.controller');
const cartRouter = require('./routes/Cart')
const cartRouterDelete = require('./routes/deleteCart')
const checkoutRouter = require('./routes/Checkout');
const orderRouter = require('./routes/orders');
const getMessageRouter = require('./routes/messages/getMessages');
const messageRouter = require('./routes/messages/postMessages');
const WishListRouter = require('./routes/WishList');
const vendorWalletRouter = require('./routes/VendorWallet');
const testWalletRouter = require('./routes/testWalletRouter');

const { connect } = require('http2');

var app = express();

connectDB();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(
  cors({
    origin: ["http://localhost:5173", "https://openmarket-1-ajhv.onrender.com"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
  })
);

app.use('/', indexRouter);
app.use('/api/clients', clientsRouter);
app.use('/api/vendor', vendorRouter);
app.use('/api/commodity', searchCommoditiesRouter)
app.use('/api/commodity', commodityRouter);
app.use('/api/commodity', getCommodityRouter);
app.use('/api/category', categoryRouter);
app.use('/api/cart', cartRouter);
app.use('/api/cart', cartRouterDelete)
app.use('/api/orders', orderRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/messages', getMessageRouter);
app.use('/api/messages', messageRouter);
app.use('/api/wishList', WishListRouter);
app.use('/api/test', testWalletRouter);
app.use('/api/vendorWallet', vendorWalletRouter);

module.exports = app;
