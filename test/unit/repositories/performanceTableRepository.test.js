const PerformanceTable = require('../../../src/models/performanceTable');
const performanceTableRepository = require('../../../src/repositories/performanceTableRepository');

// Mock the PerformanceTable model
jest.mock('../../../src/models/performanceTable');

describe('PerformanceTableRepository', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    test('should create a performance table successfully', async () => {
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

      // Mock the create method of the PerformanceTable model
      PerformanceTable.create.mockResolvedValue(mockCreatedTable);

      // Act
      const result = await performanceTableRepository.create(mockTableData);

      // Assert
      expect(PerformanceTable.create).toHaveBeenCalledWith(mockTableData);
      expect(result).toEqual(mockCreatedTable);
    });

    test('should throw an error if creation fails', async () => {
      // Arrange
      const mockTableData = {
        session: '123e4567-e89b-12d3-a456-426614174000',
        level: '123e4567-e89b-12d3-a456-426614174001'
      };

      const mockError = new Error('Database error');
      PerformanceTable.create.mockRejectedValue(mockError);

      // Act & Assert
      await expect(performanceTableRepository.create(mockTableData))
        .rejects
        .toThrow('Database error');
      
      expect(PerformanceTable.create).toHaveBeenCalledWith(mockTableData);
    });
  });

  // Additional tests for other repository methods can be added here
  // For example, if you add methods like findById, update, delete, etc.
});