const levelService = require('../services/levelService');
const { getLogger } = require('../config/logger');

const logger = getLogger('level-controller');


/**
 * Controller for Level operations
 * Handles HTTP requests for levels
 */
class LevelController {
    /**
     * Get data for a specific level
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @returns {Object} Response with level data or error
     */
    async getLevelData(req, res) {
        try {
            const { level, taskName } = req.query;

            logger.info(`Getting data for level ${level} for task ${taskName}`);

            // Convert level to number
            const levelNumber = parseInt(level, 10);

            const levelData = await levelService.getLevelData(levelNumber, taskName);

            logger.info(`Level ${level} data successfully obtained`, {
                levelId: levelData.levelId,
                task: taskName
            });

            return res.status(200).json({
                success: true,
                data: levelData,
                message: 'Level data successfully obtained'
            });

        } catch (error) {
            // Determine status code based on error type
            let statusCode = 500;
            if (error.message.includes('must be a valid')) {
                statusCode = 400; // Bad Request
            } else if (error.message.includes('No data found')) {
                statusCode = 404; // Not Found
            }

            logger.error(`Error getting level data`, {
                level: req.query.level,
                task: req.query.taskName,
                statusCode,
                error: error.message
            });

            return res.status(statusCode).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = new LevelController();
