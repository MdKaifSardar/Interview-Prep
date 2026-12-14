// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';

type Target = typeof import('./starter');
const { requireRoles }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-16: RBAC middleware allows permitted roles and blocks others', async () => {
  const app = express();

  // Fake auth injector
  app.use((req, _res, next) => {
    const role = req.headers['x-fake-role'];
    if (typeof role === 'string') req.user = { id: 1, role };
    next();
  });

  app.get('/admin', requireRoles('admin', 'superadmin'), (_req, res) => {
    res.json({ access: 'granted' });
  });

  // Unauthenticated
  const resNoAuth = await request(app).get('/admin');
  assert.strictEqual(resNoAuth.status, 401);

  // Insufficient role (user)
  const resUser = await request(app).get('/admin').set('x-fake-role', 'user');
  assert.strictEqual(resUser.status, 403);

  // Permitted role (admin)
  const resAdmin = await request(app).get('/admin').set('x-fake-role', 'admin');
  assert.strictEqual(resAdmin.status, 200);
  assert.strictEqual(resAdmin.body.access, 'granted');
});
