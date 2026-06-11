const { createClient } = require("redis");
const config = require("./config");

const redisClient = createClient({
    url: config.REDIS_URL
});

redisClient.on("error", (err) => {
    console.log("Redis error:", err);
});

(async () => {
    await redisClient.connect();
    console.log("Redis connected");
})();

module.exports = redisClient;