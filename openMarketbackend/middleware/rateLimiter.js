const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");
const redisClient = require("../utils/redis");
const { LoggingEnabled$ } = require("@aws-sdk/client-s3");

const createLimiter = ({ windowMs, max, message}) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      message: message || "Too many requests, please try again later.",
    },
  standardHeaders: true,
  legacyHeaders: false,

  store: new RedisStore({
    sendCommand: (...args) =>
      redisClient.sendCommand(args)
  })
});
};


module.exports = {
  commodityLimiter: createLimiter({ windowMs: 60 * 1000, max: 100 }),
  commodityByIdLimiter: createLimiter({ windowMs: 60 * 1000, max: 200 }),
  postCommodityLimiter: createLimiter({ windowMs: 60 * 1000, max: 10 }),
  patchCommodityLimiter: createLimiter({ windowMs: 60 * 1000, max: 20 }),
  deleteCommodityLimiter: createLimiter({ windowMs: 60 * 1000, max: 5 }),
  getCartLimiter: createLimiter({ windowMs: 60 * 1000, max: 100 }),
  updateCartLimiter: createLimiter({ windowMs: 60 * 1000, max: 60 }),
  deleteCartLimiter: createLimiter({ windowMs: 60 * 1000, max: 30 }),
  checkoutLimiter: createLimiter({ windowMs: 60 * 1000, max: 10 }),
  loginLimiter: createLimiter({ windowMs: 15 * 60 * 1000, max: 50}),
  signUpLimiter: createLimiter({ windowMs: 60 * 60 * 1000,max: 50}),
  getClientLimiter: createLimiter({ windowMs: 60 * 1000, max: 50 }),
  vendorWalletsLimiter: createLimiter({ windowMs: 60 * 1000, max: 20 }),
  searchLimiter: createLimiter({ windowMs: 60 * 1000, max: 50 }),
  getOrdersLimiter: createLimiter({ windowMs: 60 * 1000, max: 50 }),
  wishListLimiter: createLimiter({ windowMs: 60 * 1000, max: 70 }),
};