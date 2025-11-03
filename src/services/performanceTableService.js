const performanceTableRepository = require('../repositories/performanceTableRepository');
const { getLogger } = require('../config/logger');
const logger = getLogger('performance-table-service');

/**
 * Service for PerformanceTable operations
 * Handles business logic for performance tables
 */
class PerformanceTableService {
  /**
   * Create a new performance table
   * @param {Object} tableData - Data for the new performance table
   * @returns {Promise<Object>} Created performance table
   */
  async createPerformanceTable(tableData) {
    try {
      logger.info(`Validating data to create performance table`, {
        session: tableData.session,
        level: tableData.level
      });

      // Validate input data
      if (!tableData.session || !tableData.level) {
        logger.error(`Validation failed: session and level are required`, {
          session: tableData.session,
          level: tableData.level
        });
        throw new Error('session and level are required');
      }

      logger.info(`Creating performance table in repository`, {
        session: tableData.session,
        level: tableData.level
      });

      // Create performance table using repository
      const table = await performanceTableRepository.create(tableData);

      logger.info(`Performance table successfully created in service`, {
        id: table.id,
        session: table.session,
        level: table.level
      });

      return table;
    } catch (error) {
      logger.error(`Error creating performance table in service`, {
        data: tableData,
        error: error.message
      });
      throw error;
    }
  }
}

module.exports = new PerformanceTableService();