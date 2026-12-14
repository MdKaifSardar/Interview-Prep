// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { hashPassword, verifyPassword }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-14: Hashes password securely and verifies matches', async () => {
  const secret = 'SuperSecureP@ssword123';
  const hash = await hashPassword(secret, 8);

  assert.notStrictEqual(hash, secret, 'Hash must not equal plaintext');
  assert.ok(hash.startsWith('$2'), 'Hash should have bcrypt prefix');

  const isMatch = await verifyPassword(secret, hash);
  assert.strictEqual(isMatch, true, 'Correct password must verify');

  const isMismatch = await verifyPassword('wrong-password', hash);
  assert.strictEqual(isMismatch, false, 'Wrong password must be rejected');
});
