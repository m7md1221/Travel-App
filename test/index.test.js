const request = require('supertest');
const { app, server } = require('../src/server/index');

describe('Express Server Tests', () => {
  it('should respond with 200 for GET /', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
  });

  it('should return weather data for POST /weather', async () => {
    const response = await request(app)
      .post('/weather')
      .send({ lat: 35.6895, lon: 139.6917 });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('list');
  });
});
afterAll(() => {
  if (server && server.close) {
      server.close();
  }
});