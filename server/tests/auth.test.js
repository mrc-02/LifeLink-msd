const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../server');
const User = require('../models/User');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

afterEach(async () => {
  // clean database between tests
  await User.deleteMany({});
});

describe('Auth endpoints', () => {
  test('Register -> Login flow', async () => {
    const user = { name: 'Test User', email: 'test@example.com', password: 'Password123!' };

    const registerRes = await request(app).post('/api/auth/register').send(user);
    expect(registerRes.statusCode).toBe(201);
    expect(registerRes.body).toHaveProperty('success', true);
    expect(registerRes.body).toHaveProperty('token');

    const loginRes = await request(app).post('/api/auth/login').send({ email: user.email, password: user.password });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body).toHaveProperty('success', true);
    expect(loginRes.body).toHaveProperty('token');
  });

  test('Forgot password returns success message', async () => {
    const user = { name: 'Test User', email: 'forgot@example.com', password: 'Password123!' };
    await request(app).post('/api/auth/register').send(user);

    const res = await request(app).post('/api/auth/forgot-password').send({ email: user.email });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body).toHaveProperty('message');
  });
});
