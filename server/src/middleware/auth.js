const jwt = require("jsonwebtoken");
const { env } = require("../config/env");
const { findUserById } = require("../services/stateStore");

function requireAuth(roles = []) {
  return async (req, _res, next) => {
    try {
      const header = req.headers.authorization || "";
      const token = header.startsWith("Bearer ") ? header.slice(7) : null;

      if (!token) {
        const error = new Error("Unauthorized");
        error.statusCode = 401;
        throw error;
      }

      const payload = jwt.verify(token, env.JWT_SECRET);
      const user = await findUserById(payload.sub);

      if (!user) {
        const error = new Error("Unauthorized");
        error.statusCode = 401;
        throw error;
      }

      if (roles.length && !roles.includes(user.role)) {
        const error = new Error("Forbidden");
        error.statusCode = 403;
        throw error;
      }

      req.user = user;
      next();
    } catch (error) {
      error.statusCode = error.statusCode || 401;
      next(error);
    }
  };
}

module.exports = { requireAuth };
