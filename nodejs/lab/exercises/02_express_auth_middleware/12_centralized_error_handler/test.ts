// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import type { Request, Response } from 'express';
import request from 'supertest';

type Target = typeof import('./starter');
const { centralErrorHandler }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-12: Production-grade centralized error middleware', async (t) => {
  const app = express();

  // Middleware to attach req.id if header provided
  app.use((req, _res, next) => {
    const header = req.headers['x-request-id'];
    if (typeof header === 'string') {
      req.id = header;
    }
    next();
  });

  // 1. Operational error route
  app.get('/operational', (_req, _res, next) => {
    next(Object.assign(new Error('Item not found'), { statusCode: 404, isOperational: true }));
  });

  // 2. Unexpected crash route
  app.get('/crash', (_req, _res, next) => {
    next(new Error('FATAL: Database connection timeout!'));
  });

  // 3. Headers already sent route (streaming simulation)
  app.get('/headers-sent', (_req, res, next) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write('Partial data chunk...');
    // Error happens mid-stream:
    next(new Error('Stream interrupted'));
  });

  // 4. Malformed JSON syntax error route
  app.get('/bad-json', (_req, _res, next) => {
    next(Object.assign(new SyntaxError('Unexpected token } in JSON'), { status: 400, body: '{"bad": }' }));
  });

  // 5. Validation error route with field details
  app.get('/validation', (_req, _res, next) => {
    next(
      Object.assign(new Error('Validation failed'), {
        statusCode: 422,
        isOperational: true,
        details: [
          { field: 'email', message: 'Invalid email format' },
          { field: 'age', message: 'Must be 18 or older' },
        ],
      }),
    );
  });

  app.use(centralErrorHandler);

  await t.test('1. Handles operational error with appropriate status and fail tag', async () => {
    const res = await request(app).get('/operational');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.body.status, 'fail');
    assert.strictEqual(res.body.message, 'Item not found');
  });

  await t.test('2. Masks unexpected crash and defaults to 500 error', async () => {
    const res = await request(app).get('/crash');
    assert.strictEqual(res.status, 500);
    assert.strictEqual(res.body.status, 'error');
    assert.strictEqual(res.body.message, 'Internal server error');
    assert.strictEqual(res.body.stack, undefined, 'Stack trace must never leak to clients');
  });

  await t.test('3. Guards against headersSent and delegates to Express default handler via next(err)', async () => {
    let nextCalledWith: unknown = null;
    const mockReq = {};
    const mockRes = {
      headersSent: true,
      status: () => {
        throw new Error('Should NOT call status() when headersSent is true');
      },
    };

    const streamErr = new Error('Mid-stream failure');
    // Partial mocks: `as unknown as X` tells TS "treat this fake as the real type"
    centralErrorHandler(streamErr, mockReq as unknown as Request, mockRes as unknown as Response, (err?: unknown) => {
      nextCalledWith = err;
    });

    assert.strictEqual(nextCalledWith, streamErr, 'Must delegate to next(err) when headersSent is true');
  });

  await t.test('4. Catches malformed JSON syntax errors and returns 400', async () => {
    const res = await request(app).get('/bad-json');
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.status, 'fail');
    assert.strictEqual(res.body.message, 'Malformed JSON payload');
  });

  await t.test('5. Attaches requestId to response if req.id is present', async () => {
    const res = await request(app).get('/operational').set('X-Request-Id', 'req-trace-12345');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.body.requestId, 'req-trace-12345');
  });

  await t.test('6. Forwards validation details payload when present', async () => {
    const res = await request(app).get('/validation');
    assert.strictEqual(res.status, 422);
    assert.strictEqual(res.body.status, 'fail');
    assert.ok(Array.isArray(res.body.details));
    assert.strictEqual(res.body.details.length, 2);
    assert.strictEqual(res.body.details[0].field, 'email');
  });
});
