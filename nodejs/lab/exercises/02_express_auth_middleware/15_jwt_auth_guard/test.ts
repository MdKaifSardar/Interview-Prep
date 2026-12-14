// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';

type Target = typeof import('./starter');
const { authenticateJwt }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-15: JWT guard blocks unauthenticated and validates tokens', async () => {
  const SECRET = 'jwt-lab-secret';
  const app = express();

  app.get('/protected', authenticateJwt(SECRET), (req, res) => {
    // `!` = the guard above guarantees req.user exists here
    res.json({ message: 'Welcome ' + req.user!.username });
  });

  // Missing header
  const resMissing = await request(app).get('/protected');
  assert.strictEqual(resMissing.status, 401);

  // Invalid token
  const resBadToken = await request(app).get('/protected').set('Authorization', 'Bearer invalid.token.value');
  assert.strictEqual(resBadToken.status, 403);

  // Valid token
  const validToken = jwt.sign({ username: 'kaif', role: 'admin' }, SECRET, { expiresIn: '1h' });
  const resGood = await request(app).get('/protected').set('Authorization', 'Bearer ' + validToken);
  assert.strictEqual(resGood.status, 200);
  assert.strictEqual(resGood.body.message, 'Welcome kaif');
});
