const express = require("express");
const clientsRouter = express.Router();
const Client = require("../models/client");
const config = require("../utils/config");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const upload = require("../middleware/upload");
const uploadToS3 = require("../utils/uploadTos3");
const {loginLimiter, signUpLimiter, getClientLimiter} = require("../middleware/rateLimiter");
const { sendVerificationEmail } = require("../services/emailServices");

const getClientQuery = (filters = {}, lastClientId) => {
  const query = { ...filters };

  if (lastClientId) {
    query._id = { $lt: lastClientId };
  }

  return query;
};

//clientsRouter.get('/:id')
clientsRouter.get("/", getClientLimiter, async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 20;
    const { lastClientId } = req.query;

    const client = await Client.find(getClientQuery({}, lastClientId))
      .limit(limit)
      .sort({ _id: -1 })
      .select("name email phoneNumber address profilePicture emailVerified verificationToken")
      .lean();
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

clientsRouter.get("/verify-email/:token", getClientLimiter, async (req, res) => {
    try {

      console.log("RAW token:", req.params.token);
      const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

console.log("Hashed token:", hashedToken);
      const client = await Client.findOne({ verificationToken: hashedToken });
      
console.log("Client found:", client);
      if (!client) {
        return res.status(400).json({ error: "Invalid verification token.", success: false });
      }

      client.emailVerified = true;
      client.verificationToken = undefined;

      await client.save();

      const clientForToken = {
        id: client._id.toString(),
        email: client.email,
        name: client.name,
      }

      const token = jwt.sign(clientForToken, config.JWT_SECRET, {expiresIn: '1h'})
      const refreshToken = jwt.sign(clientForToken, config.JWT_SECRET_REFRESH, {expiresIn: '7d'})

      res.json({
        message: "Email verified successfully and logedIn.",
        success: true,
        token,
        refreshToken,
        client
        });
    } catch (error) {
      console.error("Email verification error:", error);
      res.status(500).json({ error: "Email verification failed" });
    }
  },
);

clientsRouter.post( "/signup", signUpLimiter, upload.single("profilePicture"), async (req, res) => {
    try {
      const { name, email, phoneNumber, password, address } = req.body;

      if (!name || !email || !phoneNumber || !password || !address) {
        return res.status(400).json({ error: "All fields are required." });
      }

      if (!req.file) {
        return res.status(400).json({ error: "Profile picture is required." });
      }

      const existingClient = await Client.findOne({ email })
        .select("email")
        .lean();
      if (existingClient) {
        return res.status(400).json({ error: "Client already exists." });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const fileUrl = await uploadToS3(req.file);

      const verificationToken = crypto.randomBytes(32).toString("hex");
      const hashedVerificationToken = await crypto.createHash("sha256").update(verificationToken).digest("hex");

      const client = new Client({
        name,
        email,
        phoneNumber,
        password: hashedPassword,
        address,
        profilePicture: fileUrl,
        emailVerified: false,
        verificationToken: hashedVerificationToken,
      });

      const savedClient = await client.save();
      const verificationLink = `${config.FRONTEND_URL}/authanticate/verify-email/${verificationToken}`;

      await sendVerificationEmail(email, verificationLink);

      console.log("Verification email sent:", email);

      const clientForToken = {
        id: savedClient._id.toString(),
        email: savedClient.email,
        name: savedClient.name,
      };

      const token = jwt.sign(clientForToken, config.JWT_SECRET, { expiresIn: "1h",});
      const refreshToken = jwt.sign(clientForToken, config.JWT_SECRET_REFRESH, { expiresIn: "7d", });

      res.status(201).json({
        message: "Client created successfully",
        token,
        refreshToken,
        client: savedClient,
        success: true,
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({
        error: "Signup failed",
        message: error.message,
        success: false,
      });
    }
  },
);

clientsRouter.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password, phoneNumber } = req.body;

    if (!email || !password || !phoneNumber) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const client = await Client.findOne({ email })
      .select( "email name password phoneNumber profilePicture emailVerified _id verificationToken",  )
      //.lean();
    if (!client) {
      return res.status(403).json({ error: "Incorrect data." });
    }

    if (client.phoneNumber !== phoneNumber) {
      return res.status(400).json({ error: "Incorrect data." });
    }

    const isPasswordValid = await bcrypt.compare(password, client.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Incorrect data.", success: false });
    }

    if (!client.emailVerified) {
      console.warn(`Login attempt with unverified email: ${email}`);
      const verificationToken = crypto.randomBytes(32).toString("hex");
      const hashedVerificationToken = await crypto.createHash("sha256").update(verificationToken).digest("hex");

      client.verificationToken = hashedVerificationToken;
      await client.save();

      const verificationLink = `${config.FRONTEND_URL}/authanticate/verify-email/${verificationToken}`;

      await sendVerificationEmail(email, verificationLink);

      console.log("Verification email sent:", email);
      return res.status(403).json({error: "Email not verified. Please check your inbox.", success: false, });
    }

    const clientForToken = {
      id: client._id.toString(),
      email: client.email,
      name: client.name,
    };

    const token = jwt.sign(clientForToken, config.JWT_SECRET, {
      expiresIn: "1h",
    });
    const refreshToken = jwt.sign(clientForToken, config.JWT_SECRET_REFRESH, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      refreshToken,
      client,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

clientsRouter.post("/logout", (req, res) => {
  try {
  } catch (err) {
    res.status(500).json({ error: "Logout failed" });
  }
});

module.exports = clientsRouter;
