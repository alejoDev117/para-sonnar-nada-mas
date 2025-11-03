const request = require('supertest');
const app = require('../../../server');

describe('GET /health', () => {
  test('should return 200 status and server status information', async () => {
    // Make request to the health endpoint
    const response = await request(app)
      .get('/health')
      .set('Accept', 'application/json');

    // Assert response
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'OK');
    expect(response.body).toHaveProperty('message', 'Server is running');
  });
});