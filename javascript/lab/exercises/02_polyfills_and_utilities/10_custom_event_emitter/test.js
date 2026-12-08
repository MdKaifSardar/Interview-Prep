const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { EventEmitter } = require(target);

test('JS-10: Custom EventEmitter handles on, emit, once, off, and mid-loop removal', () => {
  const emitter = new EventEmitter();
  const calls = [];

  const fn1 = (msg) => calls.push(`1:${msg}`);
  const fn2 = (msg) => calls.push(`2:${msg}`);

  emitter.on('msg', fn1).on('msg', fn2);
  assert.strictEqual(emitter.listenerCount('msg'), 2);
  assert.strictEqual(emitter.emit('msg', 'hi'), true);
  assert.strictEqual(emitter.emit('unknown'), false);
  assert.deepStrictEqual(calls, ['1:hi', '2:hi']);

  emitter.off('msg', fn1);
  assert.strictEqual(emitter.listenerCount('msg'), 1);

  // once + second listener should NOT skip second listener on removal
  const onceOrder = [];
  emitter.once('step', () => onceOrder.push('once'));
  emitter.on('step', () => onceOrder.push('always'));
  emitter.emit('step');
  emitter.emit('step');
  assert.deepStrictEqual(onceOrder, ['once', 'always', 'always']);
  assert.strictEqual(emitter.listenerCount('step'), 1);

  // Early cancellation of once listener via original fn
  let fired = false;
  const early = () => { fired = true; };
  emitter.once('cancel', early);
  emitter.off('cancel', early);
  emitter.emit('cancel');
  assert.strictEqual(fired, false);
});
