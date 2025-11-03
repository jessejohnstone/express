// src/middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error(err); // for developer
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
};



//loggers.jsx
// src/utils/logger.js
exports.info = (...args) => console.log('[INFO]', ...args);
exports.error = (...args) => console.error('[ERROR]', ...args);
