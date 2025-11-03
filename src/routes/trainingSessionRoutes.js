const express = require('express');
const trainingSessionController = require('../controllers/trainingSessionController');
const router = express.Router();

/**
 * @swagger
 * /api/training-sessions/{id}:
 *   get:
 *       summary: Get a training session by ID
 *       description: Returns a training session if the provided ID is valid.
 *       tags:
 *         - Training Sessions
 *       parameters:
 *         - name: id
 *           in: path
 *           required: true
 *           description: Training session ID
 *           schema:
 *             type: string
 *       responses:
 *         '200':
 *           description: Training session found successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: true
 *                   data:
 *                     type: object
 *                     description: Training session data
 *                   message:
 *                     type: string
 *                     example: Training session found successfully
 *         '404':
 *           description: Training session not found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: Training session not found
 *         '500':
 *           description: Internal server error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: Internal server error
 */
router.get('/:id', trainingSessionController.getTrainingSession);

/**
 * @swagger
 * /api/training-sessions/update-results:
 *   put:
 *       summary: Update training session results
 *       description: Updates the results of a training session by calling the stored procedure cc.actualizar_resultados_sesion
 *       tags:
 *         - Training Sessions
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - studentDocumentNumber
 *                 - sessionId
 *               properties:
 *                 studentDocumentNumber:
 *                   type: string
 *                   description: Student document number
 *                 sessionId:
 *                   type: string
 *                   description: Training session ID
 *       responses:
 *         '200':
 *           description: Session results successfully updated
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: true
 *                   message:
 *                     type: string
 *                     example: Session results successfully updated
 *         '404':
 *           description: Training session not found
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: Training session not found
 *         '500':
 *           description: Internal server error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: Internal server error
 */
router.put('/update-results', trainingSessionController.updateSessionResults);

/**
 * @swagger
 * /api/training-sessions/progress/{studentDocumentNumber}:
 *   get:
 *       summary: Get student progress
 *       description: Returns the progress data for a specific student by their document number.
 *       tags:
 *         - Training Sessions
 *       parameters:
 *         - name: studentDocumentNumber
 *           in: path
 *           required: true
 *           description: Student document number
 *           schema:
 *             type: string
 *       responses:
 *         '200':
 *           description: Student progress retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: true
 *                   data:
 *                     type: array
 *                     description: Student progress data
 *                   message:
 *                     type: string
 *                     example: Progress student found successfully
 *         '404':
 *           description: No progress found for this student
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: No progress found for this student
 *         '500':
 *           description: Internal server error
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                     example: false
 *                   error:
 *                     type: string
 *                     example: Internal server error
 */
router.get('/progress/:studentDocumentNumber', trainingSessionController.getProgressStudent);

module.exports = router;