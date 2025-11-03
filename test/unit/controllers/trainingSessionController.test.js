const trainingSessionController = require('../../../src/controllers/trainingSessionController');
const trainingSessionService = require('../../../src/services/trainingSessionService');

// Mock the service
jest.mock('../../../src/services/trainingSessionService');

describe('TrainingSessionController', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getTrainingSession', () => {
    test('should get a training session and return 200 status', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockSession = {
        id: mockSessionId,
        studentDocumentNumber: '12345678',
        taskName: 'Stellar Castaways',
        createdAt: new Date().toISOString()
      };

      // Mock request and response
      const req = {
        params: {
          id: mockSessionId
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method
      trainingSessionService.getTrainingSession.mockResolvedValue(mockSession);

      // Act
      await trainingSessionController.getTrainingSession(req, res);

      // Assert
      expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockSession,
        message: 'Training session found successfully'
      });
    });

    test('should return 404 status when session is not found', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';

      // Mock request and response
      const req = {
        params: {
          id: mockSessionId
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to return null
      trainingSessionService.getTrainingSession.mockResolvedValue(null);

      // Act
      await trainingSessionController.getTrainingSession(req, res);

      // Assert
      expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'Training session not found'
      });
    });

    test('should return 500 status when service throws an error', async () => {
      // Arrange
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';

      // Mock request and response
      const req = {
        params: {
          id: mockSessionId
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      const mockError = new Error('Database connection error');
      trainingSessionService.getTrainingSession.mockRejectedValue(mockError);

      // Act
      await trainingSessionController.getTrainingSession(req, res);

      // Assert
      expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'Database connection error'
      });
    });
  });

  describe('updateSessionResults', () => {
    test('should update session results and return 200 status', async () => {
      // Arrange
      const mockStudentDocumentNumber = '12345678';
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockAuthToken = 'Bearer token123';

      // Mock request and response
      const req = {
        body: {
          studentDocumentNumber: mockStudentDocumentNumber,
          sessionId: mockSessionId
        },
        headers: {
          authorization: mockAuthToken
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method
      trainingSessionService.updateSessionResults.mockResolvedValue();

      // Act
      await trainingSessionController.updateSessionResults(req, res);

      // Assert
      expect(trainingSessionService.updateSessionResults).toHaveBeenCalledWith(
        mockStudentDocumentNumber, 
        mockSessionId, 
        mockAuthToken
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        message: 'Session results successfully updated'
      });
    });

    test('should return 500 status when service throws an error', async () => {
      // Arrange
      const mockStudentDocumentNumber = '12345678';
      const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
      const mockAuthToken = 'Bearer token123';

      // Mock request and response
      const req = {
        body: {
          studentDocumentNumber: mockStudentDocumentNumber,
          sessionId: mockSessionId
        },
        headers: {
          authorization: mockAuthToken
        }
      };

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // Mock the service method to throw an error
      const mockError = new Error('API connection error');
      trainingSessionService.updateSessionResults.mockRejectedValue(mockError);

      // Act
      await trainingSessionController.updateSessionResults(req, res);

      // Assert
      expect(trainingSessionService.updateSessionResults).toHaveBeenCalledWith(
        mockStudentDocumentNumber, 
        mockSessionId, 
        mockAuthToken
      );
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        error: 'API connection error'
      });
    });
  });
});