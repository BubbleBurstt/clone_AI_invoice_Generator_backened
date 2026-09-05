require("dotenv").config();
const dns = require("dns");

// ONLY set custom DNS if running locally and explicitly asked via .env
if (process.env.NODE_ENV === "development" && process.env.LOCAL_DNS) {
  dns.setServers([process.env.LOCAL_DNS]);
}

const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// Middleware to handle CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Connect Databases
connectDB();

// Middleware
app.use(express.json());

//Routes

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
