require("dotenv").config();

const env = {
  PORT: Number(process.env.PORT || 5000),
  MONGODB_URI: process.env.MONGODB_URI || "",
  JWT_SECRET: process.env.JWT_SECRET || "dev-secret-change-me",
  GROQ_API_KEY: process.env.GROQ_API_KEY || "",
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || "",
  QDRANT_URL: process.env.QDRANT_URL || "http://localhost:6333",
  RESEND_API_KEY: process.env.RESEND_API_KEY || ""
};

module.exports = { env };
