const request = require('supertest');
const app = require('../../../server');

describe('Error Handling', () => {
  describe('404 Not Found', () => {
    test('should return 404 status for non-existent routes', async () => {
      // Make request to a non-existent route
      const response = await request(app)
        .get('/non-existent-route')
        .set('Accept', 'application/json');

      // Assert response
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Route not found');
    });
  });
});