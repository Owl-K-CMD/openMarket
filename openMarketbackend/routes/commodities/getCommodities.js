const Commodities = require("../../models/commodities");
const express = require("express");
const getCommodityRouter = express.Router();
const config = require("../../utils/config");
const { calculateDiscountedPrice } = require("../../utils/pricing");
const redisClient = require("../../utils/redis");
const { commodityLimiter, commodityByIdLimiter } = require("../../middleware/rateLimiter");

const getCommodityQuery = (filters = {}, lastCommodityId) => {
  const query = { ...filters };

  if (lastCommodityId) {
    query._id = { $lt: lastCommodityId };
  }

  return query;
};

getCommodityRouter.get("/", commodityLimiter, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastCommodityId } = req.query;

    const cachedKey = `commodities:${lastCommodityId || "first"}:${limit}`;
    const cachedCommodities = await redisClient.get(cachedKey);

    if (cachedCommodities) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedCommodities));
    }

    const commodities = await Commodities.find(
      getCommodityQuery({}, lastCommodityId),
    )
      .populate({
        path: "categoryId",
        select: "name",
      })
      .populate({
        path: "vendor",
        select: "name"
  })
      .sort({ _id: -1 })
      .limit(limit)
      .select("title unitPrice description vendor categoryId attributes images createdAt discount _id")
      .lean();

    const commoditiesWithDiscountedPrice = commodities.map((commodity) => {
      const discountedPrice = calculateDiscountedPrice(commodity);

      return {
        ...commodity,
        discountedPrice,
      };
    });

    const responseData = {
      commodities: commoditiesWithDiscountedPrice,
      nextCursor:
        commodities.length > 0 ? commodities[commodities.length - 1]._id : null,
      hasMore: commodities.length === limit,
    }

    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    )
    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

getCommodityRouter.get("/vendor/:vendorId", commodityLimiter, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastCommodityId } = req.query;

    const cachedKey = `commodities:vendor:${req.params.vendorId}:${lastCommodityId || "first"}:${limit}`;
    const cachedCommodities = await redisClient.get(cachedKey);

    if (cachedCommodities) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedCommodities));
    }
    const commodities = await Commodities.find(
      getCommodityQuery({ vendor: req.params.vendorId }, lastCommodityId),
    )
      .populate({
        path: "categoryId",
        select: "name"
  })
      .populate({
        path: "vendor",
        select: "name"
  })
      .sort({ _id: -1 })
      .limit(limit)
      .select("title unitPrice description vendor categoryId attributes images createdAt discount _id")
      .lean();
    if (commodities.length < 1) {
      return res.json(null);
    }

    const commoditiesWithDiscountedPrice = commodities.map((commodity) => {
      const discountedPrice = calculateDiscountedPrice(commodity);

      return {
        ...commodity,
        discountedPrice,
      };
    });

    const responseData = {
      commodities: commoditiesWithDiscountedPrice,
      nextCursor:
        commodities.length > 0 ? commodities[commodities.length - 1]._id : null,
      hasMore: commodities.length === limit,
    }

    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    )
    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
getCommodityRouter.get("/category/:categoryId", commodityLimiter, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastCommodityId } = req.query;

    const cachedKey = `commodities:category:${req.params.categoryId}:${lastCommodityId || "first"}:${limit}`;
    const cachedCommodities = await redisClient.get(cachedKey);

    if (cachedCommodities) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedCommodities));
    }

    const commodities = await Commodities.find(
      getCommodityQuery({categoryId: req.params.categoryId},
      lastCommodityId
    ))
      .populate({
        path: "categoryId",
        select: "name"
      })
      .populate({
        path: "vendor",
        select: "name"
      })
      .sort({ _id: -1 })
      .limit(limit)
      .select("title unitPrice description vendor categoryId attributes images createdAt discount _id")
      .lean();

    //if (commodities.length === 0) {
      //return res.json(null);
    //}

    const commoditiesWithDiscountedPrice = commodities.map((commodity) => {
      const discountedPrice = calculateDiscountedPrice(commodity);
      return { ...commodity, discountedPrice };
    });

    const responseData = {
      commodities: commoditiesWithDiscountedPrice,
      nextCursor:
        commodities.length > 0 ? commodities[commodities.length - 1]._id : null,
      hasMore: commodities.length === 20,
    }

    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    )

    res.json(responseData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

getCommodityRouter.get("/:id", commodityByIdLimiter, async (req, res) => {
  try {
    const cachedKey = `commodity:${req.params.id}`;
    const cachedCommodity = await redisClient.get(cachedKey);

    if (cachedCommodity) {
      console.log("Serving from cache");
      return res.json(JSON.parse(cachedCommodity));
    }
    const commodity = await Commodities.findById(req.params.id)
      .populate({
        path: "categoryId",
        select: "name"
      })
      .populate({
        path: "vendor",
        select: "name"
      })
      //.select("title unitPrice description vendor categoryId attributes images createdAt discount attributes")
      .lean();

    if (!commodity) {
      return res.json(null);
    }

    const discountedPrice = calculateDiscountedPrice(commodity);

    const responseData= {
      ...commodity,
      discountedPrice,
    }
    await redisClient.set(
      cachedKey,
      JSON.stringify(responseData),
      {
        EX: 3600
      }
    )
    res.json(responseData);
  } catch (err) {
    console.error("GET /:id error:", err);
    res.status(500).json({ message: err.message });
  }
});
module.exports = getCommodityRouter;