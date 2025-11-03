const levelController = require('../../../src/controllers/levelController');
const levelService = require('../../../src/services/levelService');

// Mock the service
jest.mock('../../../src/services/levelService');

describe('LevelController', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getLevelData', () => {
    test('should get level data and return 200 status', async () => {
      // Arrange
      const mockLevelData = {
        levelId: '123e4567-e89b-12d3-a456-426614174000',
        stimuliToPassNumber: 10,
        totalStimuliNumber: 15
      };

      const mockLevel = '1';
      const mockTaskName = 'Stellar Castaways';

      // Mock request and response
      const req = {
        query: {
          level: mockLevel,
          taskName: mockTaskName
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method
      levelService.getLevelData.mockResolvedValue(mockLevelData);

      // Act
      await levelController.getLevelData(req, res);

      // Assert
      expect(levelService.getLevelData).toHaveBeenCalledWith(1, mockTaskName);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockLevelData,
        message: 'Level data successfully obtained'
      });
    });

    test('should return 400 status when level is invalid', async () => {
      // Arrange
      const mockLevel = 'invalid';
      const mockTaskName = 'Stellar Castaways';

      // Mock request and response
      const req = {
        query: {
          level: mockLevel,
          taskName: mockTaskName
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      const mockError = new Error('The level number must be a valid numeric value');
      levelService.getLevelData.mockRejectedValue(mockError);

      // Act
      await levelController.getLevelData(req, res);

      // Assert
      expect(levelService.getLevelData).toHaveBeenCalledWith(NaN, mockTaskName);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'The level number must be a valid numeric value'
      });
    });

    test('should return 404 status when level data is not found', async () => {
      // Arrange
      const mockLevel = '999';
      const mockTaskName = 'Nonexistent Task';

      // Mock request and response
      const req = {
        query: {
          level: mockLevel,
          taskName: mockTaskName
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      const mockError = new Error('No data found for level 999 of task "Nonexistent Task"');
      levelService.getLevelData.mockRejectedValue(mockError);

      // Act
      await levelController.getLevelData(req, res);

      // Assert
      expect(levelService.getLevelData).toHaveBeenCalledWith(999, mockTaskName);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'No data found for level 999 of task "Nonexistent Task"'
      });
    });

    test('should return 500 status for unexpected errors', async () => {
      // Arrange
      const mockLevel = '1';
      const mockTaskName = 'Stellar Castaways';

      // Mock request and response
      const req = {
        query: {
          level: mockLevel,
          taskName: mockTaskName
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      const mockError = new Error('Unexpected database error');
      levelService.getLevelData.mockRejectedValue(mockError);

      // Act
      await levelController.getLevelData(req, res);

      // Assert
      expect(levelService.getLevelData).toHaveBeenCalledWith(1, mockTaskName);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'Unexpected database error'
      });
    });
  });
});