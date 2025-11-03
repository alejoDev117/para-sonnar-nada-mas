// Test setup file
const { sequelize } = require('../src/config/sequelize');
const { getLogger } = require('../src/config/logger');

// Mock logger to prevent console output during tests
jest.mock('../src/config/logger', () => ({
  getLogger: jest.fn().mockReturnValue({
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn()
  })
}));

// Function to reset database before/after tests
const resetDatabase = async () => {
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('resetDatabase should only be called in test environment');
  }
  
  // For tests that need actual database interaction
  // await sequelize.sync({ force: true });
};

// Global setup before all tests
beforeAll(async () => {
  // Set test environment
  process.env.NODE_ENV = 'test';
});

// Global teardown after all tests
afterAll(async () => {
  // Close database connection
  await sequelize.close();
});

module.exports = {
  resetDatabase
};