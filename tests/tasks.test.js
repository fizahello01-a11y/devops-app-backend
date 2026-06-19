const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  it('GET /health returns 200', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
  });
});

describe('Tasks API', () => {
  let createdId;

  it('GET /api/tasks returns list', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('POST /api/tasks creates task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test Task', description: 'Testing', priority: 'low' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Test Task');
    createdId = res.body.id;
  });

  it('POST /api/tasks fails without title', async () => {
    const res = await request(app).post('/api/tasks').send({});
    expect(res.status).toBe(400);
  });

  it('GET /api/tasks/:id returns task', async () => {
    const res = await request(app).get(`/api/tasks/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  it('PUT /api/tasks/:id updates task', async () => {
    const res = await request(app)
      .put(`/api/tasks/${createdId}`)
      .send({ status: 'done' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('done');
  });

  it('DELETE /api/tasks/:id deletes task', async () => {
    const res = await request(app).delete(`/api/tasks/${createdId}`);
    expect(res.status).toBe(204);
  });

  it('GET /api/tasks/stats returns counts', async () => {
    const res = await request(app).get('/api/tasks/stats');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('total');
  });
});
