const express = require('express');
const performanceTableRoutes = require('./performanceTableRoutes');
const trainingSessionRoutes = require('./trainingSessionRoutes');
const levelRoutes = require('./levelRoutes');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const router = express.Router();

// Swagger definition
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Inhibitory Control API',
      version: '1.0.0',
      description: 'API for the Inhibitory Control system',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3005',
        description: 'Development server'
      }
    ]
  },
  apis: ['./src/routes/*.js'] // Path to the API docs
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Swagger documentation route
router.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API routes
router.use('/performance-tables', performanceTableRoutes);
router.use('/training-sessions', trainingSessionRoutes);
router.use('/level', levelRoutes);

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check server status
 *     description: Endpoint to verify that the server is working correctly
 *     tags:
 *       - System
 *     responses:
 *       '200':
 *         description: Server working correctly
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                 message:
 *                   type: string
 *                   example: Server is running
 */
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

module.exports = router;
