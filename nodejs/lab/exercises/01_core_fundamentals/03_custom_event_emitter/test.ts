// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { MyEventEmitter }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-03: Custom EventEmitter operations', () => {
  const emitter = new MyEventEmitter();
  const calls: string[] = [];

  const fn1 = (msg: string) => calls.push('fn1:' + msg);
  const fn2 = (msg: string) => calls.push('fn2:' + msg);

  emitter.on('greet', fn1);
  emitter.on('greet', fn2);

  assert.strictEqual(emitter.listenerCount('greet'), 2);

  emitter.emit('greet', 'hello');
  assert.deepStrictEqual(calls, ['fn1:hello', 'fn2:hello']);

  // Test off
  emitter.off('greet', fn1);
  assert.strictEqual(emitter.listenerCount('greet'), 1);

  emitter.emit('greet', 'again');
  assert.deepStrictEqual(calls, ['fn1:hello', 'fn2:hello', 'fn2:again']);

  // Test once
  let onceCount = 0;
  emitter.once('ping', () => onceCount++);
  emitter.emit('ping');
  emitter.emit('ping');
  assert.strictEqual(onceCount, 1);
  assert.strictEqual(emitter.listenerCount('ping'), 0);
});
