const trainingSessionService = require('../../../src/services/trainingSessionService');
const trainingSessionRepository = require('../../../src/repositories/trainingSessionRepository');
const ApiClient = require('../../../src/clients/ApiClient');

// Mock the repository and ApiClient
jest.mock('../../../src/repositories/trainingSessionRepository');
jest.mock('../../../src/clients/ApiClient');

describe('TrainingSessionService', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getTrainingSession', () => {
    test('should get a training session by id', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockSession = {
        id: mockSessionId,
        studentDocumentNumber: '12345678',
        taskName: 'Stellar Castaways',
        createdAt: new Date().toISOString()
      };

      // Mock the repository method
      trainingSessionRepository.findById.mockResolvedValue(mockSession);

      // Act
      const result = await trainingSessionService.getTrainingSession(mockSessionId);

      // Assert
      expect(trainingSessionRepository.findById).toHaveBeenCalledWith(mockSessionId);
      expect(result).toEqual(mockSession);
    });

    test('should return null if session is not found', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';

      // Mock the repository method to return null
      trainingSessionRepository.findById.mockResolvedValue(null);

      // Act
      const result = await trainingSessionService.getTrainingSession(mockSessionId);

      // Assert
      expect(trainingSessionRepository.findById).toHaveBeenCalledWith(mockSessionId);
      expect(result).toBeNull();
    });

    test('should propagate repository errors', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockError = new Error('Database connection error');

      // Mock the repository method to throw an error
      trainingSessionRepository.findById.mockRejectedValue(mockError);

      // Act & Assert
      await expect(trainingSessionService.getTrainingSession(mockSessionId))
        .rejects
        .toThrow('Database connection error');
      
      expect(trainingSessionRepository.findById).toHaveBeenCalledWith(mockSessionId);
    });
  });

  describe('updateSessionResults', () => {
    test('should update session results successfully', async () => {
      // Arrange
      const mockStudentDocumentNumber = '12345678';
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockAuthToken = 'Bearer token123';
      
      const mockMetricsResult = [{
        obtenerresultadosestudianteft: {
          correctAnswers: 10,
          errors: 2,
          totalTime: '00:05:30'
        }
      }];

      // Mock the repository method
      trainingSessionRepository.getStudentMetrics.mockResolvedValue(mockMetricsResult);

      // Mock the ApiClient constructor and put method
      const mockPutMethod = jest.fn().mockResolvedValue({});
      ApiClient.mockImplementation(() => ({
        put: mockPutMethod
      }));

      // Act
      await trainingSessionService.updateSessionResults(
        mockStudentDocumentNumber, 
        mockSessionId, 
        mockAuthToken
      );

      // Assert
      expect(trainingSessionRepository.getStudentMetrics).toHaveBeenCalledWith(mockStudentDocumentNumber);
      expect(ApiClient).toHaveBeenCalledWith(
        'http://localhost:3001/api/entrenamientos-cognitivos/sesiones',
        {'Authorization': `Bearer ${mockAuthToken}`}
      );
      expect(mockPutMethod).toHaveBeenCalledWith(
        `/${mockSessionId}/finalizar`, 
        mockMetricsResult[0].obtenerresultadosestudianteft
      );
    });

    test('should propagate repository errors', async () => {
      // Arrange
      const mockStudentDocumentNumber = '12345678';
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockAuthToken = 'Bearer token123';
      
      const mockError = new Error('Database query error');

      // Mock the repository method to throw an error
      trainingSessionRepository.getStudentMetrics.mockRejectedValue(mockError);

      // Act & Assert
      await expect(trainingSessionService.updateSessionResults(
        mockStudentDocumentNumber, 
        mockSessionId, 
        mockAuthToken
      ))
        .rejects
        .toThrow('Database query error');
      
      expect(trainingSessionRepository.getStudentMetrics).toHaveBeenCalledWith(mockStudentDocumentNumber);
      expect(ApiClient).not.toHaveBeenCalled();
    });

    test('should propagate API client errors', async () => {
      // Arrange
      const mockStudentDocumentNumber = '12345678';
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockAuthToken = 'Bearer token123';
      
      const mockMetricsResult = [{
        obtenerresultadosestudianteft: {
          correctAnswers: 10,
          errors: 2,
          totalTime: '00:05:30'
        }
      }];

      // Mock the repository method
      trainingSessionRepository.getStudentMetrics.mockResolvedValue(mockMetricsResult);

      // Mock the ApiClient constructor and put method to throw an error
      const mockError = new Error('API connection error');
      const mockPutMethod = jest.fn().mockRejectedValue(mockError);
      ApiClient.mockImplementation(() => ({
        put: mockPutMethod
      }));

      // Act & Assert
      await expect(trainingSessionService.updateSessionResults(
        mockStudentDocumentNumber, 
        mockSessionId, 
        mockAuthToken
      ))
        .rejects
        .toThrow('API connection error');
      
      expect(trainingSessionRepository.getStudentMetrics).toHaveBeenCalledWith(mockStudentDocumentNumber);
      expect(ApiClient).toHaveBeenCalledWith(
        'http://localhost:3001/api/entrenamientos-cognitivos/sesiones',
        {'Authorization': `Bearer ${mockAuthToken}`}
      );
      expect(mockPutMethod).toHaveBeenCalledWith(
        `/${mockSessionId}/finalizar`, 
        mockMetricsResult[0].obtenerresultadosestudianteft
      );
    });
  });
});