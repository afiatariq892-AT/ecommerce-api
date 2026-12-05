const request = require('supertest');
const app = require('../src/app');
const { pool, initDb } = require('../src/db');

const testEmail = 'integration.test@example.com';

beforeAll(async () => {
  await initDb(); // real PostgreSQL, no mocking
});

afterEach(async () => {
  // clean up test data after each test
  await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
});

afterAll(async () => {
  await pool.end();
});

describe('POST /users', () => {
  test('creates a user and stores it in the database', async () => {
    const res = await request(app)
      .post('/users')
      .send({ name: 'Test User', email: testEmail, password: 'secret123' });

    expect(res.status).toBe(201);
    expect(res.body.email).toBe(testEmail);

    // verify directly in the database
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [testEmail]);
    expect(rows.length).toBe(1);
    expect(rows[0].name).toBe('Test User');
    expect(rows[0].password_hash).not.toBe('secret123');
  });

  test('returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/users').send({ email: testEmail });
    expect(res.status).toBe(400);
  });
});
