const performanceTableService = require('../../../src/services/performanceTableService');
const performanceTableRepository = require('../../../src/repositories/performanceTableRepository');

// Mock the repository
jest.mock('../../../src/repositories/performanceTableRepository');

describe('PerformanceTableService', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createPerformanceTable', () => {
    test('should create a performance table with valid data', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000',
        level: '123e4567-e89b-12d3-a456-426614174001',
        correctAnswers: 5,
        errors: 2,
        brainsObtained: 3,
        passed: true,
        reactionTime: 1.5,
        playedTime: '00:05:30',
        studentDocumentNumber: '12345678'
      };

      const mockCreatedTable = {
        id: '123e4567-e89b-12d3-a456-426614174002',
        ...mockTableData
      };

      // Mock the repository create method
      performanceTableRepository.create.mockResolvedValue(mockCreatedTable);

      // Act
      const result = await performanceTableService.createPerformanceTable(mockTableData);

      // Assert
      expect(performanceTableRepository.create).toHaveBeenCalledWith(mockTableData);
      expect(result).toEqual(mockCreatedTable);
    });

    test('should throw an error if session is missing', async () => {
      // Arrange
      const mockTableData = {
        level: '123e4567-e89b-12d3-a456-426614174001',
        correctAnswers: 5
      };

      // Act & Assert
      await expect(performanceTableService.createPerformanceTable(mockTableData))
        .rejects
        .toThrow('session and level are required');
      
      expect(performanceTableRepository.create).not.toHaveBeenCalled();
    });

    test('should throw an error if level is missing', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000',
        correctAnswers: 5
      };

      // Act & Assert
      await expect(performanceTableService.createPerformanceTable(mockTableData))
        .rejects
        .toThrow('session and level are required');
      
      expect(performanceTableRepository.create).not.toHaveBeenCalled();
    });

    test('should propagate repository errors', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000',
        level: '123e4567-e89b-12d3-a456-426614174001'
      };

      const mockError = new Error('Repository error');
      performanceTableRepository.create.mockRejectedValue(mockError);

      // Act & Assert
      await expect(performanceTableService.createPerformanceTable(mockTableData))
        .rejects
        .toThrow('Repository error');
      
      expect(performanceTableRepository.create).toHaveBeenCalledWith(mockTableData);
    });
  });

  // Additional tests for other service methods can be added here
});