// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { LruTtlCache }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-28: O(1) LRU + TTL cache evicts least recently used and expired entries', async () => {
  const cache = new LruTtlCache<string, number>(2);

  cache.set('a', 1);
  cache.set('b', 2);
  // Touch 'a' so 'b' becomes least-recently used
  assert.strictEqual(cache.get('a'), 1);

  cache.set('c', 3);
  assert.strictEqual(cache.has('b'), false);
  assert.strictEqual(cache.get('a'), 1);
  assert.strictEqual(cache.get('c'), 3);
  assert.strictEqual(cache.size(), 2);

  // Verify TTL expiration evicts expired entry cleanly
  cache.set('temp', 99, 25);
  assert.strictEqual(cache.has('temp'), true);
  await new Promise((r) => setTimeout(r, 45));
  assert.strictEqual(cache.get('temp'), undefined);
  assert.strictEqual(cache.has('temp'), false);
});
