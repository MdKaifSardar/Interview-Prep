// starter.js
const jwt = require("jsonwebtoken");

/**
 * Creates JWT authentication middleware.
 * @param {string} secret
 * @returns {import('express').RequestHandler}
 */
function authenticateJwt(secret) {
  return (req, res, next) => {
    let authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        error: "Authorization header missing or invalid",
      });
    }

    let token = authHeader.split(" ")[1];
    jwt.verify(token, secret, (err, decoded) => {
      if (decoded) {
        req.user = decoded;
        next();
      } else if (err) {
        return res.status(403).json({
          success: false,
          error: "Invalid or expired token",
        });
      }
    });
  };
}

module.exports = { authenticateJwt };
