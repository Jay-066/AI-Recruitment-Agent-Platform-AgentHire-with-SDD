const express = require("express");
const { signupController, loginController, meController } = require("../controllers/authController");
const { validate } = require("../validators/common");
const { signupSchema, loginSchema } = require("../validators/auth");
const { requireAuth } = require("../middleware/auth");

const authRoutes = express.Router();

authRoutes.post("/signup", validate(signupSchema), signupController);
authRoutes.post("/login", validate(loginSchema), loginController);
authRoutes.get("/me", requireAuth(), meController);

module.exports = { authRoutes };
