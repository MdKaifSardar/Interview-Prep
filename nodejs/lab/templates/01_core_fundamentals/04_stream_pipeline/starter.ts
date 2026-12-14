// starter.ts
import { pipeline, Transform } from 'node:stream';
import type { Readable, Writable } from 'node:stream';

/**
 * Transforms chunks to uppercase and pipes to writable safely.
 */
export function uppercaseFileStream(readable: Readable, writable: Writable): Promise<void> {
  // TODO: Use pipeline and a Transform stream
  return Promise.resolve();
}
