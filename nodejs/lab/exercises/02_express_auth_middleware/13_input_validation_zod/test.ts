// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';
import { z } from 'zod';

type Target = typeof import('./starter');
const { validateBody }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-13: Zod validation rejects bad input with 422 and passes valid input', async () => {
  const UserSchema = z.object({
    email: z.string().email(),
    age: z.number().min(18),
  });
  // z.infer turns the runtime schema into a compile-time type: { email: string; age: number }
  type User = z.infer<typeof UserSchema>;

  const app = express();
  app.use(express.json());

  app.post('/user', validateBody(UserSchema), (req, res) => {
    const user = req.validatedBody as User;
    res.json({ success: true, data: user });
  });

  // Invalid payload
  const badRes = await request(app).post('/user').send({ email: 'not-an-email', age: 15 });
  assert.strictEqual(badRes.status, 422);
  assert.strictEqual(badRes.body.error, 'Validation failed');
  assert.strictEqual(badRes.body.details.length, 2);

  // Valid payload
  const goodRes = await request(app).post('/user').send({ email: 'valid@example.com', age: 24 });
  assert.strictEqual(goodRes.status, 200);
  assert.strictEqual(goodRes.body.data.email, 'valid@example.com');
});
