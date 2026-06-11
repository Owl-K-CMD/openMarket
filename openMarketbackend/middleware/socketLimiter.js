const redisClient = require("../utils/redis");

const  socketLimiter = async(Key, limite, windowSeconds) => {

  const count = await redisClient.incr(Key);

  if (count === 1) {
    await redisClient.expire(Key, windowSeconds);
  }

  return count <= limite;
}

module.exports = {
  socketLimiter
}
