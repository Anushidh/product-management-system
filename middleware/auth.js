// middleware/auth.js
// Authentication middleware to protect routes

/**
 * Middleware to check if user is authenticated
 * Redirects to login page if not authenticated
 */
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/login');
};

/**
 * Middleware to check if user is already logged in
 * Redirects to dashboard if already authenticated
 */
const isGuest = (req, res, next) => {
  if (req.session && req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
};

module.exports = {
  isAuthenticated,
  isGuest
};
