// starter.ts
import fs from 'node:fs/promises';
import path from 'node:path';

/** Resolve userPath inside rootDir; throw if it escapes rootDir. */
export function resolveSafePath(rootDir: string, userPath: string): string {
  // TODO
  throw new Error('Not implemented');
}

/** Recursively list files under rootDir as sorted '/'-separated relative paths. */
export async function walkFiles(rootDir: string, extFilter?: string): Promise<string[]> {
  // TODO
  throw new Error('Not implemented');
}
