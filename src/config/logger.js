const winston = require('winston');
// Note: You need to install this package with: npm install winston-daily-rotate-file
require('winston-daily-rotate-file');

/**
 * Logger configuration
 * Configures Winston logger for application-wide use
 * Includes log rotation policy: 20MB max file size and 30-day retention
 */
// Winston log levels: error: 0, warn: 1, info: 2, http: 3, verbose: 4, debug: 5, silly: 6
// Lower values have higher priority, so debug (5) is a "low value" in terms of priority
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'debug', // Set default to debug to capture all logs
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss.SSS'
    }),
    winston.format.printf(({ timestamp, level, message, service, ...meta }) => {
      // Format for INFO logs
      if (level === 'info') {
        return `${timestamp} INFO [${service || 'app'}] ${message}`;
      }

      // Format for ERROR logs with metadata
      if (level === 'error') {
        let errorMessage = `${timestamp} ERROR [${service || 'app'}] ${message}`;

        // Add metadata if available
        if (Object.keys(meta).length > 0) {
          const metaString = Object.entries(meta)
            .map(([key, value]) => `${key}=${value}`)
            .join(', ');

          errorMessage += ` ${metaString}`;
        }

        // Add error details if available
        if (meta.error) {
          errorMessage += `, Error=${meta.error}`;
        }

        return errorMessage;
      }

      // Default format for other log levels
      return `${timestamp} ${level.toUpperCase()} [${service || 'app'}] ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console({
      level: process.env.CONSOLE_LOG_LEVEL || 'info'
    }),
    // Error logs with rotation
    new winston.transports.DailyRotateFile({
      filename: 'logs/error-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'error',
      maxSize: '20m', // 20 megabytes
      maxFiles: '30d', // keep logs for 30 days
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    }),
    // Combined logs with rotation
    new winston.transports.DailyRotateFile({
      filename: 'logs/combined-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m', // 20 megabytes
      maxFiles: '30d', // keep logs for 30 days
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    }),
    // Debug logs with rotation (with low values)
    new winston.transports.DailyRotateFile({
      filename: 'logs/debug-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'debug',
      maxSize: '20m', // 20 megabytes
      maxFiles: '30d', // keep logs for 30 days
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    })
  ]
});

// Create a logger factory function to easily create loggers with service names
const getLogger = (serviceName) => {
  return {
    info: (message) => {
      logger.info(message, { service: serviceName });
    },
    error: (message, metadata = {}) => {
      logger.error(message, { service: serviceName, ...metadata });
    },
    warn: (message, metadata = {}) => {
      logger.warn(message, { service: serviceName, ...metadata });
    },
    debug: (message, metadata = {}) => {
      logger.debug(message, { service: serviceName, ...metadata });
    }
  };
};

module.exports = { logger, getLogger };
