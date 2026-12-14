// starter.ts
export type CsvRow = Record<string, string>;
export type CsvSource = AsyncIterable<Buffer | string>;
export type BatchHandler = (batch: CsvRow[]) => Promise<void> | void;

// Overloads: the return type depends on whether onBatch is passed.
// Without onBatch → all rows. With onBatch → total row count.
export function parseCsvStream(readable: CsvSource, options: { batchSize?: number; onBatch: BatchHandler }): Promise<number>;
export function parseCsvStream(readable: CsvSource, options?: { batchSize?: number }): Promise<CsvRow[]>;
export async function parseCsvStream(
  readable: CsvSource,
  options: { batchSize?: number; onBatch?: BatchHandler } = {},
): Promise<CsvRow[] | number> {
  // TODO: buffer partial lines across chunks, first line = headers, await onBatch per batch
  throw new Error('Not implemented');
}
