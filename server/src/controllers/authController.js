const { signup, login, sanitizeUser } = require("../services/authService");
const { findUserById } = require("../services/stateStore");

async function signupController(req, res, next) {
  try {
    const result = await signup(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function loginController(req, res, next) {
  try {
    const result = await login(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function meController(req, res, next) {
  try {
    const user = await findUserById(req.user.id);
    res.status(200).json({ success: true, data: { user: sanitizeUser(user) } });
  } catch (error) {
    next(error);
  }
}

module.exports = { signupController, loginController, meController };
