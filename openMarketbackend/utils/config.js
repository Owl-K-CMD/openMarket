require("dotenv").config();

const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_SECRET_REFRESH = process.env.JWT_SECRET_REFRESH;
const SALT_ROUNDS = process.env.SALT_ROUNDS || 10;
const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY;
const AWS_SECRET_KEY = process.env.AWS_SECRET_KEY;
const AWS_BUCKET_NAME = process.env.AWS_BUCKET_NAME;
const AWS_REGION = process.env.AWS_REGION;
const REDIS_URL = process.env.REDIS_URL;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FRONTEND_URL = process.env.FRONTEND_URL

module.exports = {
  MONGODB_URI, 
  JWT_SECRET,
  JWT_SECRET_REFRESH,
  SALT_ROUNDS,
  AWS_ACCESS_KEY,
  AWS_SECRET_KEY,
  AWS_BUCKET_NAME,
  AWS_REGION,
  REDIS_URL,
  RESEND_API_KEY,
  FRONTEND_URL
};