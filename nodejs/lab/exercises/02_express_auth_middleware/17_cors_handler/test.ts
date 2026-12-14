// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';

type Target = typeof import('./starter');
const { createCorsMiddleware }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-17: Custom CORS responds to preflight OPTIONS and sets headers', async () => {
  const app = express();
  app.use(createCorsMiddleware({ origin: ['https://myapp.com'], credentials: true }));
  app.get('/api/data', (_req, res) => res.json({ ok: true }));

  // Preflight
  const resOptions = await request(app).options('/api/data').set('Origin', 'https://myapp.com');
  assert.strictEqual(resOptions.status, 204);
  assert.strictEqual(resOptions.headers['access-control-allow-origin'], 'https://myapp.com');
  assert.strictEqual(resOptions.headers['access-control-allow-credentials'], 'true');

  // Actual GET
  const resGet = await request(app).get('/api/data').set('Origin', 'https://myapp.com');
  assert.strictEqual(resGet.status, 200);
  assert.strictEqual(resGet.headers['access-control-allow-origin'], 'https://myapp.com');
});
