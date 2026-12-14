// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import type { ClosableServer, CleanupTask } from './starter';

type Target = typeof import('./starter');
const { createShutdownHandler }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-23: Graceful shutdown stops server and cleans up resources', async () => {
  let serverClosed = false;
  let dbDisconnected = false;

  const fakeServer: ClosableServer = {
    close(cb) {
      serverClosed = true;
      cb();
    },
  };

  const cleanupTasks: CleanupTask[] = [
    async () => {
      dbDisconnected = true;
    },
  ];

  const shutdown = createShutdownHandler(fakeServer, cleanupTasks, { timeoutMs: 1000 });
  const result = await shutdown();

  assert.strictEqual(result, true);
  assert.strictEqual(serverClosed, true);
  assert.strictEqual(dbDisconnected, true);
});
