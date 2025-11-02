const { validationResult } = require('express-validator');
const ErrorResponse = require('../utils/ErrorResponse');

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ErrorResponse('Validation failed', 400, errors.array()));
  }
  next();
};
