const levelRepository = require('../repositories/levelRepository');
const { getLogger } = require('../config/logger');
const logger = getLogger('level-service');

/**
 * Service for Level operations
 * Handles business logic for levels
 */
class LevelService {

    /**
     * Get data for a specific level
     * @param {number} level - Level number (for example: 1, 2, 3, etc.)
     * @param {string} taskName - Exact task name (for example: 'Stellar Castaways')
     * @returns {Promise<Object>} Level data (levelId, stimuliToPassNumber, totalStimuliNumber)
     */
    async getLevelData(level, taskName) {
        try {
            logger.info(`Validating parameters to get level data`, {
                level,
                taskName
            });

            // Validate parameters
            if (!level || isNaN(level)) {
                logger.error(`Validation failed: invalid level`, { level });
                throw new Error('The level number must be a valid numeric value');
            }

            if (!taskName || typeof taskName !== 'string') {
                logger.error(`Validation failed: invalid task name`, { taskName });
                throw new Error('The task name must be a valid text');
            }

            logger.info(`Searching for level data in repository`, {
                level,
                taskName
            });

            // Call repository to get data
            const levelData = await levelRepository.getLevelData(level, taskName);

            if (!levelData) {
                logger.info(`No data found for level`, {
                    level,
                    taskName
                });
                throw new Error(`No data found for level ${level} of task "${taskName}"`);
            }

            logger.info(`Level data successfully obtained`, {
                level,
                taskName,
                levelId: levelData.levelId
            });

            return levelData;
        } catch (error) {
            logger.error(`Error getting level data`, {
                level,
                taskName,
                error: error.message
            });
            throw error;
        }
    }
}

module.exports = new LevelService();