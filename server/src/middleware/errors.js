function notFoundHandler(_req, res) {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
}

function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: error.message || "Internal server error"
  });
}

module.exports = { notFoundHandler, errorHandler };
