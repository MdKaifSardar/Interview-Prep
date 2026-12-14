// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';

type Target = typeof import('./starter');
const { verifyApiKey }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-07: API key middleware handles all valid, invalid, and missing paths', async () => {
  const app = express();
  app.use(verifyApiKey('secret-123'));
  app.get('/data', (_req, res) => res.json({ ok: true }));

  // Missing
  const resMissing = await request(app).get('/data');
  assert.strictEqual(resMissing.status, 401);

  // Invalid key (Must not hang!)
  const resBad = await request(app).get('/data').set('x-api-key', 'wrong');
  assert.strictEqual(resBad.status, 403);

  // Valid key
  const resGood = await request(app).get('/data').set('x-api-key', 'secret-123');
  assert.strictEqual(resGood.status, 200);
});
