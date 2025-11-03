const PerformanceTable = require('../models/performanceTable');
const { getLogger } = require('../config/logger');

const logger = getLogger('performance-table-repository');

/**
 * Repository for PerformanceTable model
 * Handles database operations for performance tables
 */
class PerformanceTableRepository {
  /**
   * Create a new performance table
   * @param {Object} tableData - Data for the new performance table
   * @returns {Promise<Object>} Created performance table
   */
  async create(tableData) {
    try {
      logger.info(`Creating performance table in database`, {
        session: tableData.session,
        level: tableData.level
      });

      const table = await PerformanceTable.create(tableData);

      logger.info(`Performance table successfully created in database`, {
        id: table.id,
        session: table.session,
        level: table.level
      });

      return table;
    } catch (error) {
      logger.error(`Error creating performance table in database`, {
        data: tableData,
        error: error.message
      });

      throw error;
    }
  }
}

module.exports = new PerformanceTableRepository();