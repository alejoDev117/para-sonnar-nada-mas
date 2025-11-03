const trainingSessionService = require('../services/trainingSessionService');
const { getLogger } = require('../config/logger');

// Initialize logger
const logger = getLogger('training-session-controller');

/**
 * Controller for TrainingSession operations
 * Handles HTTP requests for training sessions
 */
class TrainingSessionController {
    /**
     * Get a training session by id
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @returns {Object} Response with training session or error
     */
    async getTrainingSession(req, res) {
        try {
            const {id} = req.params;
            logger.info(`Getting training session with ID ${id}`);
            const session = await trainingSessionService.getTrainingSession(id);

            if (!session) {
                logger.info(`Training session with ID ${id} not found`);
                return res.status(404).json({
                    success: false,
                    error: 'Training session not found'
                })
            }

            logger.info(`Training session with ID ${id} successfully found`);
            return res.status(200).json({
                success: true,
                data: session,
                message: 'Training session found successfully'
            })

        } catch (error) {
            logger.error(`Error getting training session`, { 
                sessionId: req.params.id, 
                error: error.message 
            });
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Update results of a training session
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @returns {Object} Response with success message or error
     */
    async updateSessionResults(req, res) {
        try {
            const { studentDocumentNumber, sessionId } = req.body;
            const authToken = req.headers.authorization;

            logger.info(`Updating training session results`, {
                studentDocumentNumber: studentDocumentNumber,
                sessionId: sessionId
            });

            // Call service to update results
            await trainingSessionService.updateSessionResults(studentDocumentNumber, sessionId, authToken);

            logger.info(`Session results successfully updated`, {
                studentDocumentNumber: studentDocumentNumber,
                sessionId: sessionId
            });

            return res.status(200).json({
                success: true,
                message: 'Session results successfully updated'
            });

        } catch (error) {
            logger.error(`Error updating training session results`, {
                studentDocumentNumber: req.body.studentDocumentNumber,
                sessionId: req.body.sessionId,
                error: error.message
            });

            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    /**
     * Get a training session by id
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @returns {Object} Response with progress student or error
     */
    async getProgressStudent(req, res) {
        try {
            const { studentDocumentNumber } = req.params;
            logger.info(`Getting progress student`, {
                studentDocumentNumber: studentDocumentNumber
            });

            const result = await trainingSessionService.getProgressStudent(studentDocumentNumber);

            logger.info(`Progress student successfully obtained`, {
                studentDocumentNumber: studentDocumentNumber,
                resultsCount: result.length
            });

            return res.status(200).json({
                success: true,
                data: result,
                message: 'Progress student found successfully'
            });

        } catch (error) {
            logger.error(`Error getting progress student`, {
                studentDocumentNumber: req.params.studentDocumentNumber,
                error: error.message
            });
            return res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

}

module.exports = new TrainingSessionController();