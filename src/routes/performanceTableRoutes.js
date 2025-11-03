const express = require('express');
const performanceTableController = require('../controllers/performanceTableController');
const router = express.Router();

/**
 * @swagger
 * /api/performance-tables:
 *   post:
 *     summary: Create a new performance table
 *     description: Creates a new performance table with the provided data
 *     tags: [PerformanceTables]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - session
 *               - level
 *             properties:
 *               session:
 *                 type: string
 *                 format: uuid
 *                 description: The session ID
 *               level:
 *                 type: string
 *                 format: uuid
 *                 description: The level ID
 *               correctAnswers:
 *                 type: integer
 *                 description: Number of correct answers
 *                 default: 0
 *               errors:
 *                 type: integer
 *                 description: Number of errors
 *                 default: 0
 *               brainsObtained:
 *                 type: integer
 *                 description: Number of brains obtained
 *                 default: 0
 *               passed:
 *                 type: boolean
 *                 description: Whether the performance was approved
 *                 default: false
 *               reactionTime:
 *                 type: number
 *                 format: double
 *                 description: Reaction time
 *                 default: 0
 *               playedTime:
 *                 type: string
 *                 description: Time played (interval)
 *                 default: '00:00:00'
 *               startTime:
 *                 type: string
 *                 format: date-time
 *                 description: Start time
 *               endTime:
 *                 type: string
 *                 format: date-time
 *                 description: End time
 *               studentDocumentNumber:
 *                 type: string
 *                 description: Student document number
 *     responses:
 *       201:
 *         description: Performance table created successfully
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
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     session:
 *                       type: string
 *                       format: uuid
 *                     level:
 *                       type: string
 *                       format: uuid
 *                     correctAnswers:
 *                       type: integer
 *                     errors:
 *                       type: integer
 *                     brainsObtained:
 *                       type: integer
 *                     passed:
 *                       type: boolean
 *                     reactionTime:
 *                       type: number
 *                       format: double
 *                     playedTime:
 *                       type: string
 *                     startTime:
 *                       type: string
 *                       format: date-time
 *                     endTime:
 *                       type: string
 *                       format: date-time
 *                     studentDocumentNumber:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: "Performance table created successfully"
 *       400:
 *         description: Bad request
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
 *                   example: "session and level are required"
 */
router.post('/', performanceTableController.createPerformanceTable);

module.exports = router;