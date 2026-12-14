// solution.ts
export function collectExecutionOrder(): Promise<string[]> {
  return new Promise((resolve) => {
    setImmediate(() => {
      const logs: string[] = [];

      logs.push('sync');

      process.nextTick(() => {
        logs.push('nextTick');
      });

      Promise.resolve().then(() => {
        logs.push('promise');
      });

      setTimeout(() => {
        logs.push('timeout_0');
        checkDone();
      }, 15);

      setImmediate(() => {
        logs.push('setImmediate');
        checkDone();
      });

      function checkDone(): void {
        if (logs.length === 5) {
          resolve(logs);
        }
      }
    });
  });
}
