const levelService = require('../../../src/services/levelService');
const levelRepository = require('../../../src/repositories/levelRepository');

// Mock the repository
jest.mock('../../../src/repositories/levelRepository');

describe('LevelService', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getLevelData', () => {
    test('should get level data with valid parameters', async () => {
      // Arrange
      const mockLevel = 1;
      const mockTaskName = 'Stellar Castaways';
      
      const mockLevelData = {
        levelId: '123e4567-e89b-12d3-a456-426614174000',
        stimuliToPassNumber: 10,
        totalStimuliNumber: 15
      };

      // Mock the repository method
      levelRepository.getLevelData.mockResolvedValue(mockLevelData);

      // Act
      const result = await levelService.getLevelData(mockLevel, mockTaskName);

      // Assert
      expect(levelRepository.getLevelData).toHaveBeenCalledWith(mockLevel, mockTaskName);
      expect(result).toEqual(mockLevelData);
    });

    test('should throw an error if level is not a number', async () => {
      // Arrange
      const mockLevel = null;
      const mockTaskName = 'Stellar Castaways';

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow('The level number must be a valid numeric value');
      
      expect(levelRepository.getLevelData).not.toHaveBeenCalled();
    });

    test('should throw an error if level is NaN', async () => {
      // Arrange
      const mockLevel = NaN;
      const mockTaskName = 'Stellar Castaways';

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow('The level number must be a valid numeric value');
      
      expect(levelRepository.getLevelData).not.toHaveBeenCalled();
    });

    test('should throw an error if taskName is missing', async () => {
      // Arrange
      const mockLevel = 1;
      const mockTaskName = null;

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow('The task name must be a valid text');
      
      expect(levelRepository.getLevelData).not.toHaveBeenCalled();
    });

    test('should throw an error if taskName is not a string', async () => {
      // Arrange
      const mockLevel = 1;
      const mockTaskName = 123; // Not a string

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow('The task name must be a valid text');
      
      expect(levelRepository.getLevelData).not.toHaveBeenCalled();
    });

    test('should throw an error if no data is found for the level', async () => {
      // Arrange
      const mockLevel = 999;
      const mockTaskName = 'Nonexistent Task';

      // Mock the repository method to return null
      levelRepository.getLevelData.mockResolvedValue(null);

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow(`No data found for level ${mockLevel} of task "${mockTaskName}"`);
      
      expect(levelRepository.getLevelData).toHaveBeenCalledWith(mockLevel, mockTaskName);
    });

    test('should propagate repository errors', async () => {
      // Arrange
      const mockLevel = 1;
      const mockTaskName = 'Stellar Castaways';

      const mockError = new Error('Database connection error');
      levelRepository.getLevelData.mockRejectedValue(mockError);

      // Act & Assert
      await expect(levelService.getLevelData(mockLevel, mockTaskName))
        .rejects
        .toThrow('Database connection error');
      
      expect(levelRepository.getLevelData).toHaveBeenCalledWith(mockLevel, mockTaskName);
    });
  });
});