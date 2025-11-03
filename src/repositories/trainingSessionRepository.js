const TrainingSession = require('../models/trainingSession');
const { sequelize } = require('../config/sequelize');
const { getLogger } = require('../config/logger');

// Initialize logger
const logger = getLogger('training-session-repository');

/**
 * Repository for TrainingSession model
 * Handles database operations for training sessions
 */
class TrainingSessionRepository {
    /**
     * Find a training session by id
     * @param {string} id - ID of the training session
     * @returns {Promise<Object>} Training session
     */
    async findById(id) {
        try {
            logger.info(`Querying training session in database`, { sessionId: id });
            const session = await TrainingSession.findOne({
                where: {'idsesionentrenamiento': id }
            });

            if (session) {
                logger.info(`Training session found in database`, { sessionId: id });
            } else {
                logger.info(`Training session not found in database`, { sessionId: id });
            }

            return session;
        } catch (error) {
            logger.error(`Error querying training session in database`, { 
                sessionId: id, 
                error: error.message 
            });
            throw error;
        }
    }

    /**
     * Get student metrics
     * @param {string} studentDocumentNumber - Student document number
     * @returns {Promise<Object>}
     */
    async getStudentMetrics(studentDocumentNumber) {
        try {
            logger.info(`Getting student metrics from database`, { 
                studentDocumentNumber: studentDocumentNumber 
            });

            // Execute the postgres function that returns the metrics
            const result = await sequelize.query(
                'SELECT * FROM ci.obtenerresultadosestudianteft(:estudiante_id)', // Keep the original function name
                {
                    replacements: { 
                        estudiante_id: studentDocumentNumber
                    },
                    type: sequelize.QueryTypes.SELECT,
                }
            );

            logger.info(`Student metrics successfully obtained`, { 
                studentDocumentNumber: studentDocumentNumber,
                resultsCount: result.length
            });

            return result;

        } catch (error) {
            logger.error(`Error getting student metrics from database`, { 
                studentDocumentNumber: studentDocumentNumber, 
                error: error.message 
            });
            throw error;
        }
    }

    /**
     * Get student progress
     * @param {string} studentDocumentNumber - Student document number
     * @returns {Promise<Object>}
     */
    async getProgressStudent(studentDocumentNumber) {
        try {
            logger.info(`Getting Progress student from database`, {
                studentDocumentNumber: studentDocumentNumber
            });

            // Execute the postgres function that returns the metrics
            const result = await sequelize.query(
                'SELECT * FROM ci.obtenerprogresoestudianteft(:estudiante_id)', // Keep the original function name
                {
                    replacements: {
                        estudiante_id: studentDocumentNumber
                    },
                    type: sequelize.QueryTypes.SELECT,
                }
            );

            logger.info(`Student progress successfully obtained`, {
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

module.exports = new TrainingSessionRepository();