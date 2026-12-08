const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { debounce } = require(target);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('JS-06: debounce coalesces rapid calls, preserves this, and supports cancel & leading', async (t) => {
  await t.test('1. Trailing debounce fires once with latest args and preserves this', async () => {
    const calls = [];
    const obj = {
      prefix: 'ok',
      run: debounce(function (x) {
        calls.push(`${this.prefix}:${x}`);
      }, 30),
    };

    obj.run('a');
    obj.run('b');
    obj.run('c');
    assert.strictEqual(calls.length, 0);

    await sleep(55);
    assert.deepStrictEqual(calls, ['ok:c']);
  });

  await t.test('2. Cancel aborts pending execution and leading fires immediately once', async () => {
    const canceled = [];
    const fn = debounce((v) => canceled.push(v), 30);
    fn(1);
    fn.cancel();
    await sleep(50);
    assert.deepStrictEqual(canceled, []);

    const leadCalls = [];
    const leadFn = debounce((v) => leadCalls.push(v), 30, { leading: true });
    leadFn('first');
    leadFn('ignored');
    assert.deepStrictEqual(leadCalls, ['first']);
    await sleep(50);
    leadFn('second-window');
    assert.deepStrictEqual(leadCalls, ['first', 'second-window']);
  });
});
