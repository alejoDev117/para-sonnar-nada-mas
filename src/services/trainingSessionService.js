const trainingSessionRepository =
    require('../repositories/trainingSessionRepository');
const ApiClient = require('../clients/ApiClient');
const { getLogger } = require('../config/logger');
const { cognitiveTrainingApiUrl } = require('../config/apiConfig');

// Initialize logger
const logger = getLogger('training-session-service');

/**
 * Service for TrainingSession operations
 * Handles business logic for training sessions
 */
class TrainingSessionService {
    /**
     * Get a training session by id
     * @param {string} id - ID of the training session
     * @returns {Promise<Object>} Training session
     */
    async getTrainingSession(id) {
        try {
            logger.info(`Searching for training session by ID`, { sessionId: id });
            const session = await trainingSessionRepository.findById(id);

            if (session) {
                logger.info(`Training session found`, { sessionId: id });
            } else {
                logger.info(`Training session not found`, { sessionId: id });
            }

            return session;
        } catch (error) {
            logger.error(`Error searching for training session`, { 
                sessionId: id, 
                error: error.message 
            });
            throw error;
        }
    }

    /**
     * Update results of a training session
     * @param {string} studentDocumentNumber - Student document number
     * @param {string} sessionId - ID of the training session
     * @param {string} authToken - token of cc
     * @returns {Promise<void>}
     */
    async updateSessionResults(studentDocumentNumber, sessionId, authToken) {
        try {
            logger.info(`Getting student metrics`, { 
                studentDocumentNumber: studentDocumentNumber, 
                sessionId: sessionId 
            });

            const result = await trainingSessionRepository.getStudentMetrics(studentDocumentNumber);
            const metrics = result[0].obtenerresultadosestudianteft;

            logger.info(`Metrics obtained, updating session results`, { 
                studentDocumentNumber: studentDocumentNumber, 
                sessionId: sessionId 
            });

            const apiClient = new ApiClient(
                `${cognitiveTrainingApiUrl}/api/entrenamientos-cognitivos/sesiones`,
                {'Authorization': `Bearer ${authToken}`}
            );

            await apiClient.put(`/${sessionId}/finalizar`, metrics);

            logger.info(`Session results successfully updated`, { 
                studentDocumentNumber: studentDocumentNumber, 
                sessionId: sessionId 
            });
        } catch (error) {
            logger.error(`Error updating session results`, { 
                studentDocumentNumber: studentDocumentNumber, 
                sessionId: sessionId, 
                error: error.message 
            });
            throw error;
        }
    }

    /**
     * Get a training session by id
     * @param {string} studentDocumentNumber - Student document number
     * @returns {Promise<Object>} Progress student
     */
    async getProgressStudent(studentDocumentNumber) {
        try {
            logger.info(`Getting Progress student from database`, {
                studentDocumentNumber: studentDocumentNumber
            });

            const result = await trainingSessionRepository.getProgressStudent(studentDocumentNumber);

            logger.info(`Progress student successfully obtained`, {
                studentDocumentNumber: studentDocumentNumber,
                resultsCount: result.length
            });

            return result;

        } catch (error) {
            logger.error(`Error getting progress student from database`, {
                studentDocumentNumber: studentDocumentNumber,
                error: error.message
            });
            throw error;
        }
    }
}

module.exports = new TrainingSessionService();