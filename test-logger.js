// Test script for logger configuration
const { logger, getLogger } = require('./src/config/logger');

console.log('Testing logger configuration...');

// Test direct logger
logger.debug('This is a debug message from direct logger');
logger.info('This is an info message from direct logger');
logger.warn('This is a warning message from direct logger');
logger.error('This is an error message from direct logger', { 
  additionalInfo: 'Some error details', 
  error: new Error('Test error') 
});

// Test service-specific logger
const serviceLogger = getLogger('TestService');
serviceLogger.debug('This is a debug message from service logger');
serviceLogger.info('This is an info message from service logger');
serviceLogger.warn('This is a warning message from service logger');
serviceLogger.error('This is an error message from service logger', { 
  additionalInfo: 'Some error details', 
  error: new Error('Test error') 
});

console.log('Logger test completed. Check the logs directory for the generated log files.');
console.log('Note: You need to install winston-daily-rotate-file package with:');
console.log('npm install winston-daily-rotate-file');