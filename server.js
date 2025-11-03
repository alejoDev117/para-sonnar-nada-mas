require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { sequelize, testConnection } = require('./src/config/sequelize');
const routes = require('./src/routes');
const PerformanceTable = require("./src/models/performanceTable");
const { getLogger } = require('./src/config/logger');

const logger = getLogger('server');
const app = express();
const PORT = process.env.PORT || 3000;

// -------------------- Middlewares --------------------
app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -------------------- API Routes --------------------
app.use('/api', routes);

// -------------------- Frontend (React build) --------------------
const distPath = path.join(__dirname, 'public', 'dist');
app.use(express.static(distPath));

// -------------------- Error handler --------------------
app.use((err, req, res, next) => {
  logger.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

// -------------------- SPA Fallback --------------------
// Cualquier ruta que no sea /api o archivo estático → React index.html
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// -------------------- Start Server --------------------
const startServer = async () => {
  try {
    await testConnection();

    if (process.env.NODE_ENV === 'development') {
      await PerformanceTable.sync({ alter: true });
      logger.info('Database synced');
    }

    app.listen(PORT, () => {
      logger.info(`✅ Server running on port ${PORT}`);
      logger.info(`📡 API available at http://localhost:${PORT}/api`);
      logger.info(`💻 Frontend available at http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error('❌ Error starting server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
