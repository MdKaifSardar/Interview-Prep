const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { collectJsEventLoopOrder } = require(target);

test('JS-03: Event loop drains sync, async-before-await, microtasks, then setTimeout', async () => {
  const order = await collectJsEventLoopOrder();
  assert.deepStrictEqual(order, [
    'sync_1',
    'async_sync_part',
    'sync_2',
    'promise_microtask',
    'async_after_await',
    'setTimeout_0',
  ]);
});
