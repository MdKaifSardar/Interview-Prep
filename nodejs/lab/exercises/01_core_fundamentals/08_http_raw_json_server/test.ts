// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import { Readable } from 'node:stream';
import type { AddressInfo } from 'node:net';

type Target = typeof import('./starter');
const { readJsonBody, createRawServer }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-08: Raw node:http JSON server and Buffer body reader', async (t) => {
  await t.test('1. Buffer.concat reassembles split multi-byte UTF-8 chunks cleanly', async () => {
    const full = Buffer.from(JSON.stringify({ msg: 'Hi 🚀' }), 'utf8');
    // Split right inside the 4-byte emoji UTF-8 sequence
    const splitAt = full.indexOf(0xf0) + 2;
    const stream = Readable.from([full.subarray(0, splitAt), full.subarray(splitAt)]);
    const parsed = await readJsonBody(stream);
    assert.deepStrictEqual(parsed, { msg: 'Hi 🚀' });
  });

  await t.test('2. Handles /health, /echo, 400, 413, and 404 over live HTTP', async () => {
    const server = createRawServer({ maxBytes: 40 });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address() as AddressInfo;
    const baseUrl = `http://127.0.0.1:${port}`;

    try {
      const healthRes = await fetch(`${baseUrl}/health`);
      assert.strictEqual(healthRes.status, 200);
      assert.deepStrictEqual(await healthRes.json(), { ok: true });

      const echoRes = await fetch(`${baseUrl}/echo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: 1 }),
      });
      assert.strictEqual(echoRes.status, 200);
      assert.deepStrictEqual(await echoRes.json(), { received: { ok: 1 } });

      const badJsonRes = await fetch(`${baseUrl}/echo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{bad',
      });
      assert.strictEqual(badJsonRes.status, 400);

      const largeRes = await fetch(`${baseUrl}/echo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: 'x'.repeat(60) }),
      });
      assert.strictEqual(largeRes.status, 413);

      const notFoundRes = await fetch(`${baseUrl}/missing`);
      assert.strictEqual(notFoundRes.status, 404);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
