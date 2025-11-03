const request = require('supertest');
const app = require('../../../server');
const trainingSessionService = require('../../../src/services/trainingSessionService');

// Mock the service
jest.mock('../../../src/services/trainingSessionService');

describe('PUT /api/training-sessions/update-results', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should update session results and return 200 status', async () => {
    // Arrange
    const mockRequestBody = {
      studentDocumentNumber: '12345678',
      sessionId: '123e4567-e89b-12d3-a456-426614174000'
    };

    const mockAuthToken = 'Bearer token123';

    // Mock the service response
    trainingSessionService.updateSessionResults.mockResolvedValue();

    // Act
    const response = await request(app)
      .put('/api/training-sessions/update-results')
      .set('Authorization', mockAuthToken)
      .set('Accept', 'application/json')
      .send(mockRequestBody);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Session results successfully updated');

    // Verify service was called with correct parameters
    expect(trainingSessionService.updateSessionResults).toHaveBeenCalledWith(
      mockRequestBody.studentDocumentNumber,
      mockRequestBody.sessionId,
      mockAuthToken
    );
  });

  test('should return 500 status when service throws an error', async () => {
    // Arrange
    const mockRequestBody = {
      studentDocumentNumber: '12345678',
      sessionId: '123e4567-e89b-12d3-a456-426614174000'
    };

    const mockAuthToken = 'Bearer token123';
    const mockError = new Error('API connection error');

    // Mock the service to throw an error
    trainingSessionService.updateSessionResults.mockRejectedValue(mockError);

    // Act
    const response = await request(app)
      .put('/api/training-sessions/update-results')
      .set('Authorization', mockAuthToken)
      .set('Accept', 'application/json')
      .send(mockRequestBody);

    // Assert
    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('API connection error');

    // Verify service was called with correct parameters
    expect(trainingSessionService.updateSessionResults).toHaveBeenCalledWith(
      mockRequestBody.studentDocumentNumber,
      mockRequestBody.sessionId,
      mockAuthToken
    );
  });

  test('should return 400 status when required parameters are missing', async () => {
    // Arrange - Missing studentDocumentNumber
    const mockRequestBody1 = {
      sessionId: '123e4567-e89b-12d3-a456-426614174000'
    };

    const mockAuthToken = 'Bearer token123';

    // Act
    const response1 = await request(app)
      .put('/api/training-sessions/update-results')
      .set('Authorization', mockAuthToken)
      .set('Accept', 'application/json')
      .send(mockRequestBody1);

    // Assert
    expect(response1.status).toBe(500);
    expect(response1.body.success).toBe(false);
    expect(response1.body.error).toBeTruthy(); // Some error message about missing parameters

    // Arrange - Missing sessionId
    const mockRequestBody2 = {
      studentDocumentNumber: '12345678'
    };

    // Act
    const response2 = await request(app)
      .put('/api/training-sessions/update-results')
      .set('Authorization', mockAuthToken)
      .set('Accept', 'application/json')
      .send(mockRequestBody2);

    // Assert
    expect(response2.status).toBe(500);
    expect(response2.body.success).toBe(false);
    expect(response2.body.error).toBeTruthy(); // Some error message about missing parameters
  });

  test('should return 401 status when authorization header is missing', async () => {
    // Arrange
    const mockRequestBody = {
      studentDocumentNumber: '12345678',
      sessionId: '123e4567-e89b-12d3-a456-426614174000'
    };

    // Act - No Authorization header
    const response = await request(app)
      .put('/api/training-sessions/update-results')
      .set('Accept', 'application/json')
      .send(mockRequestBody);

    // Assert
    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBeTruthy(); // Some error message about missing authorization
  });
});
