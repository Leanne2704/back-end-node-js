// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next(); // User is authenticated
  } else {
    return res.status(401).json({ error: "Authentication required" });
  }
};

// Role-based authorization middleware
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const userRole = req.session.user.role;
    if (roles.includes(userRole)) {
      return next(); // User has required role
    } else {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
  };
};

module.exports = {
  requireAuth,
  requireRole,
};
