const request = require('supertest');
const app = require('../src/app');
const Task = require('../src/task');

afterEach(() => jest.restoreAllMocks());

test('health returns ok', async () => {
  const res = await request(app).get('/api/health');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('ok');
});

test('lists tasks', async () => {
  jest.spyOn(Task, 'find').mockReturnValue({ sort: async () => [{ title: 'Demo' }] });
  const res = await request(app).get('/api/tasks');
  expect(res.body).toEqual([{ title: 'Demo' }]);
});

test('creates a task', async () => {
  jest.spyOn(Task, 'create').mockResolvedValue({ title: 'Ship it' });
  const res = await request(app).post('/api/tasks').send({ title: ' Ship it ' });
  expect(res.status).toBe(201);
  expect(Task.create).toHaveBeenCalledWith({ title: 'Ship it' });
});

test('rejects an empty title', async () => {
  const res = await request(app).post('/api/tasks').send({ title: '  ' });
  expect(res.status).toBe(400);
});

test('rejects a bad id', async () => {
  const res = await request(app).delete('/api/tasks/nope');
  expect(res.status).toBe(400);
});
