function verifyApiKey(expectedKey) {
  return (req, res, next) => {
    apiKey = req.headers["x-api-key"];
    if (!apiKey) {
      return res.status(401).json({
        success: false,
        error: "api key not found",
      });
    } else if (apiKey !== expectedKey) {
      return res.status(403).json({
        success: true,
        message: "api key does not match",
      });
    }
    next();
  };
}

module.exports = { verifyApiKey };
