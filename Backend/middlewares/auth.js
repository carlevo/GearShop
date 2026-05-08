const { verifyAccessToken } = require('../utils/jwt');
const HttpError = require('../utils/HttpError');

const authenticate = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return next(new HttpError(401, 'No token provided'));
  }
  try {
    req.user = verifyAccessToken(auth.slice(7));
    next();
  } catch {
    next(new HttpError(401, 'Invalid or expired token'));
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new HttpError(403, 'Forbidden: insufficient permissions'));
  }
  next();
};

module.exports = { authenticate, authorize };
