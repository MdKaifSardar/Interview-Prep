// starter.ts
export type CsvRow = Record<string, string>;
export type CsvSource = AsyncIterable<Buffer | string>;
export type BatchHandler = (batch: CsvRow[]) => Promise<void> | void;

// Overloads: the return type depends on whether onBatch is passed.
// Without onBatch → all rows. With onBatch → total row count.
async function processLine(line: string, headers: string[], rows: CsvRow[]): Promise<boolean>{
  let row: CsvRow = {};
  let cols: string[] = line.split(',');
  if(headers.length === 0){
    headers.push(...cols);
    return false;
  }

  headers.forEach((h, i) => {
    row[h] = cols[i] || '';
  })

  rows.push(row);
  return true;
} 

export function parseCsvStream(readable: CsvSource, options: { batchSize?: number; onBatch: BatchHandler }): Promise<number>;

export function parseCsvStream(readable: CsvSource, options?: { batchSize?: number }): Promise<CsvRow[]>;

export async function parseCsvStream(
  readable: CsvSource,
  options: { batchSize?: number; onBatch?: BatchHandler } = {},
): Promise<CsvRow[] | number> {
  let buffer = "";
  let headers: string[] = [];
  let rows: CsvRow[] = [];
  let {batchSize, onBatch} = options;
  let totalRows = 0;

  for await (let chunk of readable){
    buffer += chunk.toString();
    let lines = buffer.split('\n').map((b) => b.trim());
    buffer = lines.pop() ?? '';

    for(let line of lines){
      if(!line) continue;
      let result = await processLine(line, headers, rows);
      if(onBatch != undefined && batchSize != null && batchSize > 0 && rows.length >= batchSize){
        await onBatch(rows);
        rows = [];
      }
      if(result) totalRows++;
    }
  }
  if(buffer.trim().length>0){
    await processLine(buffer.trim(), headers, rows);
    totalRows++;
  }
  if (onBatch) {
    if (rows.length > 0) {
      await onBatch(rows);
    }
    return totalRows;
  }
  return rows;
}
