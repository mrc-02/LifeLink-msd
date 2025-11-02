const morgan = require('morgan');
const logger = require('../utils/logger');

// Create a stream object with a 'write' function that will be used by `morgan`
const stream = {
  write: (message) => logger.info(message.trim()),
};

// Skip logging for test environment
const skip = () => process.env.NODE_ENV === 'test';

module.exports = morgan('combined', { stream, skip });
