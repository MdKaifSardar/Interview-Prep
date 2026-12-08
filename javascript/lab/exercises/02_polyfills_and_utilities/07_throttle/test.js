const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { throttle } = require(target);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('JS-07: throttle limits execution frequency, preserves this, and flushes trailing args', async () => {
  const log = [];
  const obj = {
    tag: 't',
    fire: throttle(function (val) {
      log.push(`${this.tag}:${val}`);
    }, 45),
  };

  obj.fire(1);
  obj.fire(2);
  obj.fire(3);
  assert.deepStrictEqual(log, ['t:1']);

  await sleep(65);
  assert.deepStrictEqual(log, ['t:1', 't:3']);

  await sleep(65);
  obj.fire(4);
  assert.deepStrictEqual(log, ['t:1', 't:3', 't:4']);
});
