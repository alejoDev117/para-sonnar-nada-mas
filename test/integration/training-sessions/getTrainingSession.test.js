const request = require('supertest');
const app = require('../../../server');
const trainingSessionService = require('../../../src/services/trainingSessionService');

// Mock the service
jest.mock('../../../src/services/trainingSessionService');

describe('GET /api/training-sessions/:id', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should get a training session and return 200 status', async () => {
    // Arrange
    const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
    const mockSession = {
      id: mockSessionId,
      studentDocumentNumber: '12345678',
      taskName: 'Stellar Castaways',
      createdAt: new Date().toISOString()
    };

    // Mock the service response
    trainingSessionService.getTrainingSession.mockResolvedValue(mockSession);

    // Act
    const response = await request(app)
      .get(`/api/training-sessions/${mockSessionId}`)
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Training session found successfully');
    expect(response.body.data).toEqual(mockSession);

    // Verify service was called with correct parameters
    expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
  });

  test('should return 404 status when session is not found', async () => {
    // Arrange
    const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';

    // Mock the service response
    trainingSessionService.getTrainingSession.mockResolvedValue(null);

    // Act
    const response = await request(app)
      .get(`/api/training-sessions/${mockSessionId}`)
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Training session not found');

    // Verify service was called with correct parameters
    expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
  });

  test('should return 500 status when service throws an error', async () => {
    // Arrange
    const mockSessionId = '123e4567-e89b-12d3-a456-426614174000';
    const mockError = new Error('Database connection error');

    // Mock the service to throw an error
    trainingSessionService.getTrainingSession.mockRejectedValue(mockError);

    // Act
    const response = await request(app)
      .get(`/api/training-sessions/${mockSessionId}`)
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Database connection error');

    // Verify service was called with correct parameters
    expect(trainingSessionService.getTrainingSession).toHaveBeenCalledWith(mockSessionId);
  });
});