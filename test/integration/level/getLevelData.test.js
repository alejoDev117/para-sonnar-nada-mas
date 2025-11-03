const request = require('supertest');
const app = require('../../../server');
const levelService = require('../../../src/services/levelService');

// Mock the service
jest.mock('../../../src/services/levelService');

describe('GET /api/level/data', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should get level data and return 200 status', async () => {
    // Arrange
    const mockLevelData = {
      levelId: '123e4567-e89b-12d3-a456-426614174000',
      stimuliToPassNumber: 10,
      totalStimuliNumber: 15
    };

    // Mock the service response
    levelService.getLevelData.mockResolvedValue(mockLevelData);

    // Act
    const response = await request(app)
      .get('/api/level/data')
      .query({ level: '1', taskName: 'Stellar Castaways' })
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Level data successfully obtained');
    expect(response.body.data).toEqual(mockLevelData);

    // Verify service was called with correct parameters
    expect(levelService.getLevelData).toHaveBeenCalledWith(1, 'Stellar Castaways');
  });

  test('should return 400 status when level is invalid', async () => {
    // Arrange
    const mockError = new Error('The level number must be a valid numeric value');
    levelService.getLevelData.mockRejectedValue(mockError);

    // Act
    const response = await request(app)
      .get('/api/level/data')
      .query({ level: 'invalid', taskName: 'Stellar Castaways' })
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('The level number must be a valid numeric value');

    // Verify service was called with correct parameters
    expect(levelService.getLevelData).toHaveBeenCalledWith(NaN, 'Stellar Castaways');
  });

  test('should return 404 status when level data is not found', async () => {
    // Arrange
    const mockError = new Error('No data found for level 999 of task "Nonexistent Task"');
    levelService.getLevelData.mockRejectedValue(mockError);

    // Act
    const response = await request(app)
      .get('/api/level/data')
      .query({ level: '999', taskName: 'Nonexistent Task' })
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('No data found for level 999 of task "Nonexistent Task"');

    // Verify service was called with correct parameters
    expect(levelService.getLevelData).toHaveBeenCalledWith(999, 'Nonexistent Task');
  });

  test('should return 500 status for unexpected errors', async () => {
    // Arrange
    const mockError = new Error('Unexpected database error');
    levelService.getLevelData.mockRejectedValue(mockError);

    // Act
    const response = await request(app)
      .get('/api/level/data')
      .query({ level: '1', taskName: 'Stellar Castaways' })
      .set('Accept', 'application/json');

    // Assert
    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Unexpected database error');

    // Verify service was called with correct parameters
    expect(levelService.getLevelData).toHaveBeenCalledWith(1, 'Stellar Castaways');
  });

  test('should return 400 status when required parameters are missing', async () => {
    // Act - Missing level parameter
    const response1 = await request(app)
      .get('/api/level/data')
      .query({ taskName: 'Stellar Castaways' })
      .set('Accept', 'application/json');

    // Assert
    expect(response1.status).toBe(500);
    expect(response1.body.success).toBe(false);
    expect(response1.body.error).toBeTruthy();

    // Act - Missing taskName parameter
    const response2 = await request(app)
      .get('/api/level/data')
      .query({ level: '1' })
      .set('Accept', 'application/json');

    // Assert
    expect(response2.status).toBe(500);
    expect(response2.body.success).toBe(false);
    expect(response2.body.error).toBeTruthy();
  });
});
