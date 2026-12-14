// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import { Readable, Writable } from 'node:stream';

type Target = typeof import('./starter');
const { uppercaseFileStream }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-04: Stream pipeline transforms content cleanly', async () => {
  const source = ['hello ', 'world!'];
  const readable = Readable.from(source);

  let output = '';
  const writable = new Writable({
    write(chunk: Buffer, _encoding, cb) {
      output += chunk.toString();
      cb();
    },
  });

  await uppercaseFileStream(readable, writable);
  assert.strictEqual(output, 'HELLO WORLD!');
});
