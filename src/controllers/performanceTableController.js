const performanceTableService = require('../services/performanceTableService');
const { getLogger } = require('../config/logger');

const logger = getLogger('performance-table-controller');

/**
 * Controller for PerformanceTable operations
 * Handles HTTP requests for performance tables
 */
class PerformanceTableController {
  /**
   * Create a new performance table
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @returns {Object} Response with created performance table or error
   */
  async createPerformanceTable(req, res) {
    try {
      const tableData = req.body;

      logger.info(`Creating new performance table`, {
        session: tableData.session,
        level: tableData.level
      });

      const table = await performanceTableService.createPerformanceTable(tableData);

      logger.info(`Performance table successfully created`, {
        id: table.id,
        session: table.session,
        level: table.level
      });

      return res.status(201).json({
        success: true,
        data: table,
        message: 'Performance table created successfully'
      });
    } catch (error) {
      logger.error(`Error creating performance table`, {
        data: req.body,
        error: error.message
      });

      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new PerformanceTableController();