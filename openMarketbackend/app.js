var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const connectDB = require('./utils/db');
const cors = require('cors');

var indexRouter = require('./routes/index');
var clientsRouter = require('./routes/Clients');
const vendorRouter = require('./routes/vendors');
const commodityRouter = require('./routes/commodities');
const searchCommoditiesRouter = require('./routes/SearchCommodity')
const categoryRouter = require('./routes/category.controller');
const cartRouter = require('./routes/Cart')
const cartRouterDelete = require('./routes/deleteCart')
const orderRouter = require('./routes/orders');
const MessageRouter = require('./routes/Message');
const WishListRouter = require('./routes/WishList')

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
app.use('/api/category', categoryRouter);
app.use('/api/cart', cartRouter);
app.use('/api/cart', cartRouterDelete)
app.use('/api/orders', orderRouter);
app.use('/api/messages', MessageRouter);
app.use('/api/wishList', WishListRouter);

module.exports = app;
