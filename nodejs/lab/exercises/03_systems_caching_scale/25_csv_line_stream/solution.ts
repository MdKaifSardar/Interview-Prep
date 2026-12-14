// solution.ts
export type CsvRow = Record<string, string>;
export type CsvSource = AsyncIterable<Buffer | string>;
export type BatchHandler = (batch: CsvRow[]) => Promise<void> | void;

export function parseCsvStream(readable: CsvSource, options: { batchSize?: number; onBatch: BatchHandler }): Promise<number>;
export function parseCsvStream(readable: CsvSource, options?: { batchSize?: number }): Promise<CsvRow[]>;
export async function parseCsvStream(
  readable: CsvSource,
  { batchSize = 100, onBatch }: { batchSize?: number; onBatch?: BatchHandler } = {},
): Promise<CsvRow[] | number> {
  const rows: CsvRow[] = [];
  let batch: CsvRow[] = [];
  let totalRows = 0;
  let buffer = '';
  let headers: string[] | null = null;

  async function processLine(rawLine: string): Promise<void> {
    const line = rawLine.trim();
    if (!line) return;

    const cols = line.split(',').map((s) => s.trim());
    if (!headers) {
      headers = cols;
      return;
    }

    const row: CsvRow = {};
    headers.forEach((h, i) => {
      row[h] = cols[i] || '';
    });

    totalRows++;

    if (onBatch) {
      batch.push(row);
      if (batch.length >= batchSize) {
        const toFlush = batch;
        batch = [];
        await onBatch(toFlush);
      }
    } else {
      rows.push(row);
    }
  }

  for await (const chunk of readable) {
    buffer += chunk.toString();
    const lines = buffer.split('\n');
    // Keep last partial line in buffer until next chunk or stream end
    buffer = lines.pop() ?? '';

    for (const rawLine of lines) {
      await processLine(rawLine);
    }
  }

  // Flush final line left in buffer
  if (buffer.trim()) {
    await processLine(buffer);
  }

  // Flush remaining partial batch
  if (onBatch && batch.length > 0) {
    await onBatch(batch);
  }

  return onBatch ? totalRows : rows;
}
