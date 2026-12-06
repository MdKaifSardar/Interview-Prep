// starter.js
/**
 * Express middleware restricting routes by role.
 * @param  {...string} allowedRoles
 * @returns {import('express').RequestHandler}
 */
function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "user not found",
      });
    }

    let role = req.user.role;

    if (allowedRoles.includes(role)) {
      next();
    } else {
      return res.status(403).json({
        success: false,
        error: "user is not authorised to access this route",
      });
    }
  };
}

module.exports = { requireRoles };
