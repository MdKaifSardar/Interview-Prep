const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { createUserGreeting, createCounter } = require(target);

test('JS-02: Detached method keeps this binding and deferred read avoids stale closure', async () => {
  const user = createUserGreeting('Alice');
  const detachedGreet = user.greet;
  assert.strictEqual(user.greet(), 'Hello, Alice');
  assert.strictEqual(detachedGreet(), 'Hello, Alice');

  const counter = createCounter();
  const pending = counter.logDeferred();
  counter.increment();
  counter.increment();
  assert.strictEqual(await pending, 2);
});
