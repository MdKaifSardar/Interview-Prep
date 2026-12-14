// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import { Readable } from 'node:stream';
import type { CsvRow } from './starter';

type Target = typeof import('./starter');
const { parseCsvStream }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-25: CSV stream parser handles chunk boundaries, CRLF, and batched backpressure', async (t) => {
  await t.test('1. Splits chunks across boundaries and parses rows into objects', async () => {
    const chunks = ['name,age,city\r\nAl', 'ice,25,NYC\r\n\r\nBob,3', '0,London\nCharlie,', '35,Paris'];

    const readable = Readable.from(chunks);
    const results = await parseCsvStream(readable); // overload → CsvRow[]

    assert.strictEqual(results.length, 3);
    assert.deepStrictEqual(results[0], { name: 'Alice', age: '25', city: 'NYC' });
    assert.deepStrictEqual(results[1], { name: 'Bob', age: '30', city: 'London' });
    assert.deepStrictEqual(results[2], { name: 'Charlie', age: '35', city: 'Paris' });
  });

  await t.test('2. Flushes rows in batches and awaits async consumer (backpressure)', async () => {
    const chunks = ['id,val\n1,a\n2,b\n3', ',c\n4,d\n5,e'];

    const batches: CsvRow[][] = [];
    let inFlight = 0;
    let maxConcurrent = 0;

    const total = await parseCsvStream(Readable.from(chunks), { // overload → number
      batchSize: 2,
      onBatch: async (batch) => {
        inFlight++;
        maxConcurrent = Math.max(maxConcurrent, inFlight);
        await new Promise((r) => setTimeout(r, 15));
        batches.push(batch);
        inFlight--;
      },
    });

    assert.strictEqual(total, 5);
    assert.strictEqual(maxConcurrent, 1, 'onBatch must be awaited sequentially (backpressure)');
    assert.strictEqual(batches.length, 3);
    assert.deepStrictEqual(batches[0], [{ id: '1', val: 'a' }, { id: '2', val: 'b' }]);
    assert.deepStrictEqual(batches[1], [{ id: '3', val: 'c' }, { id: '4', val: 'd' }]);
    assert.deepStrictEqual(batches[2], [{ id: '5', val: 'e' }]);
  });
});
