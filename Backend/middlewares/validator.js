const { validationResult } = require('express-validator');
const HttpError = require('../utils/HttpError');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join(', ');
    return next(new HttpError(422, message));
  }
  next();
};

module.exports = { validate };
