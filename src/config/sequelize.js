const { Sequelize } = require('sequelize');
const config = require('./database');
const { getLogger } = require('./logger');

// Initialize logger
const logger = getLogger('database-service');

// Get the environment from NODE_ENV or default to development
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Create Sequelize instance
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging
  }
);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Conexión a la base de datos establecida exitosamente');
  } catch (error) {
    logger.error('Error al conectar con la base de datos', { error: error.message });
  }
};

// Export the sequelize instance and connection test
module.exports = {
  sequelize,
  testConnection
};
