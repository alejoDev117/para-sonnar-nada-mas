const request = require('supertest');
const app = require('../../../server');
const performanceTableService = require('../../../src/services/performanceTableService');

// Mock the service
jest.mock('../../../src/services/performanceTableService');

describe('POST /api/performance-tables', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Mock data
  const validTableData = {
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

  test('should create a performance table and return 201 status', async () => {
    // Mock the service response
    const mockCreatedTable = {
      id: '123e4567-e89b-12d3-a456-426614174002',
      ...validTableData
    };
    performanceTableService.createPerformanceTable.mockResolvedValue(mockCreatedTable);

    // Make request to the API
    const response = await request(app)
      .post('/api/performance-tables')
      .send(validTableData)
      .set('Accept', 'application/json');

    // Assert response
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Performance table created successfully');
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.session).toBe(validTableData.session);
    expect(response.body.data.level).toBe(validTableData.level);
    expect(response.body.data.correctAnswers).toBe(validTableData.correctAnswers);

    // Verify service was called with correct data
    expect(performanceTableService.createPerformanceTable).toHaveBeenCalledWith(validTableData);
  });

  test('should return 400 status when required fields are missing', async () => {
    // Invalid data missing required fields
    const invalidTableData = {
      correctAnswers: 5,
      errors: 2
      // Missing session and level
    };

    // Mock the service to throw an error
    const mockError = new Error('session and level are required');
    performanceTableService.createPerformanceTable.mockRejectedValue(mockError);

    // Make request to the API
    const response = await request(app)
      .post('/api/performance-tables')
      .send(invalidTableData)
      .set('Accept', 'application/json');

    // Assert response
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('session and level are required');

    // Verify service was called with correct data
    expect(performanceTableService.createPerformanceTable).toHaveBeenCalledWith(invalidTableData);
  });
});
