const express = require('express');
const levelController = require('../controllers/levelController');
const router = express.Router();

/**
 * @swagger
 * /api/level/data:
 *   get:
 *     summary: Get data for a specific level
 *     description: Returns levelId, totalStimuliNumber and stimuliToPassNumber data for a specific level and task.
 *     tags:
 *       - Levels
 *     parameters:
 *       - name: level
 *         in: query
 *         required: true
 *         description: Level number (for example 1, 2, 3, etc.)
 *         schema:
 *           type: integer
 *           minimum: 1
 *       - name: taskName
 *         in: query
 *         required: true
 *         description: Exact task name (for example 'Stellar Castaways')
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Level data successfully obtained
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     levelId:
 *                       type: string
 *                       format: uuid
 *                       example: "550e8400-e29b-41d4-a716-446655440000"
 *                     stimuliToPassNumber:
 *                       type: integer
 *                       example: 8
 *                     totalStimuliNumber:
 *                       type: integer
 *                       example: 10
 *                 message:
 *                   type: string
 *                   example: "Level data successfully obtained"
 *       '400':
 *         description: Invalid parameters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "The level number must be a valid numeric value"
 *       '404':
 *         description: Level or task not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "No data found for level 1 of the task \"Stellar Castaways\""
 *       '500':
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "Error getting level data: Internal error"
 */
router.get('/data', levelController.getLevelData);

module.exports = router;