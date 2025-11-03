const performanceTableController = require('../../../src/controllers/performanceTableController');
const performanceTableService = require('../../../src/services/performanceTableService');

// Mock the service
jest.mock('../../../src/services/performanceTableService');

describe('PerformanceTableController', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createPerformanceTable', () => {
    test('should create a performance table and return 201 status', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000',
        level: '123e4567-e89b-12d3-a456-426614174001',
        correctAnswers: 5
      };

      const mockCreatedTable = {
        id: '123e4567-e89b-12d3-a456-426614174002',
        ...mockTableData
      };

      // Mock request and response
      const req = {
        body: mockTableData
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method
      performanceTableService.createPerformanceTable.mockResolvedValue(mockCreatedTable);

      // Act
      await performanceTableController.createPerformanceTable(req, res);

      // Assert
      expect(performanceTableService.createPerformanceTable).toHaveBeenCalledWith(mockTableData);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockCreatedTable,
        message: 'Performance table created successfully'
      });
    });

    test('should return 400 status when service throws an error', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000'
        // Missing level field
      };

      const mockError = new Error('session and level are required');

      // Mock request and response
      const req = {
        body: mockTableData
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      performanceTableService.createPerformanceTable.mockRejectedValue(mockError);

      // Act
      await performanceTableController.createPerformanceTable(req, res);

      // Assert
      expect(performanceTableService.createPerformanceTable).toHaveBeenCalledWith(mockTableData);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'session and level are required'
      });
    });
  });

  // Additional tests for other controller methods can be added here
});