// solution.ts
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import type { Readable, Writable } from 'node:stream';

export async function uppercaseFileStream(readable: Readable, writable: Writable): Promise<void> {
  const upperTransform = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });

  await pipeline(readable, upperTransform, writable);
}
