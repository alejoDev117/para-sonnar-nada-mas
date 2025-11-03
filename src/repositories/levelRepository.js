const { sequelize } = require('../config/sequelize');
const { getLogger } = require('../config/logger');

const logger = getLogger('level-repository');

/**
 * Repository for Level operations
 * Handles database operations for levels
 */
class LevelRepository {
    /**
     * Get data for a specific level
     * @param {number} level - Level number (for example: 1, 2, 3, etc.)
     * @param {string} taskName - Exact task name (for example: 'Stellar Castaways')
     * @returns {Promise<Object>} Level data (id, stimuliToPassNumber, totalStimuliNumber)
     */
    async getLevelData(level, taskName) {
        try {
            logger.info(`Querying level data in database`, {
                level,
                taskName
            });

            // SQL query to get level data
            const [results] = await sequelize.query(
                `SELECT 
                    n.id as "levelId", 
                    n.cantidadestimulosaprobar as "stimuliToPassNumber", 
                    n.cantidadestimulostotal as "totalStimuliNumber"
                FROM ci.nivel n 
                JOIN ci.tarea t ON n.tarea = t.id
                WHERE n.numeronivel = :level
                AND t.nombre = :taskName`,
                {
                    replacements: { level, taskName },
                    type: sequelize.QueryTypes.SELECT
                }
            );

            if (results) {
                logger.info(`Level data found in database`, {
                    level,
                    taskName,
                    levelId: results.levelId
                });
            } else {
                logger.info(`No level data found in database`, {
                    level,
                    taskName
                });
            }

            return results;
        } catch (error) {
            logger.error(`Error querying level data in database`, {
                level,
                taskName,
                error: error.message
            });
            throw new Error(`Error getting level data: ${error.message}`);
        }
    }
}

module.exports = new LevelRepository();