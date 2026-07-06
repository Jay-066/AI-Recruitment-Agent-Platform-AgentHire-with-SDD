const mongoose = require("mongoose");
const { env } = require("./env");

async function connectDatabase() {
  if (!env.MONGODB_URI) {
    // eslint-disable-next-line no-console
    console.warn("MONGODB_URI is empty. Running in file-backed fallback mode.");
    return { connected: false };
  }

  try {
    await mongoose.connect(env.MONGODB_URI);
    // eslint-disable-next-line no-console
    console.log("Connected to MongoDB");
    return { connected: true };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn("MongoDB connection failed. Continuing with fallback store.", error.message);
    return { connected: false };
  }
}

module.exports = { connectDatabase };
