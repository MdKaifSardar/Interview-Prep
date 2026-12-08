const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { createAbortableSearch, createTtlStorage } = require(target);

test('JS-19: AbortController cancels stale searches and TTL storage expires JSON entries', async (t) => {
  await t.test('1. createAbortableSearch aborts previous signal on overlapping calls', async () => {
    const signals = [];
    const search = createAbortableSearch((query, signal) => {
      signals.push(signal);
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve(`res:${query}`), query === 'slow' ? 50 : 15);
        signal.addEventListener('abort', () => {
          clearTimeout(timer);
          const err = new Error('Aborted');
          err.name = 'AbortError';
          reject(err);
        });
      });
    });

    const p1 = search('slow');
    const p2 = search('fast');
    const [r1, r2] = await Promise.all([p1, p2]);

    assert.strictEqual(signals[0].aborted, true);
    assert.strictEqual(signals[1].aborted, false);
    assert.strictEqual(r1, undefined);
    assert.strictEqual(r2, 'res:fast');
  });

  await t.test('2. createTtlStorage serializes JSON and removes expired keys', async () => {
    const backing = new Map();
    const mockStorage = {
      getItem: (k) => (backing.has(k) ? backing.get(k) : null),
      setItem: (k, v) => backing.set(k, v),
      removeItem: (k) => backing.delete(k),
    };

    const ttlStore = createTtlStorage(mockStorage);
    ttlStore.set('token', { user: 'kaif' }, 30);
    assert.deepStrictEqual(ttlStore.get('token'), { user: 'kaif' });
    assert.strictEqual(typeof backing.get('token'), 'string');

    await new Promise((r) => setTimeout(r, 45));
    assert.strictEqual(ttlStore.get('token'), null);
    assert.strictEqual(backing.has('token'), false);
  });
});
