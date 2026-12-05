// solution.js
async function parseCsvStream(readable, { batchSize = 100, onBatch } = {}) {
  const rows = [];
  let batch = [];
  let totalRows = 0;
  let buffer = '';
  let headers = null;

  async function processLine(rawLine) {
    const line = rawLine.trim();
    if (!line) return;

    const cols = line.split(',').map((s) => s.trim());
    if (!headers) {
      headers = cols;
      return;
    }

    const row = {};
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
    buffer = lines.pop();

    for (const rawLine of lines) {
      await processLine(rawLine);
    }
  }

  // Flush final line left in buffer
  if (buffer && buffer.trim()) {
    await processLine(buffer);
  }

  // Flush remaining partial batch
  if (onBatch && batch.length > 0) {
    await onBatch(batch);
  }

  return onBatch ? totalRows : rows;
}

module.exports = { parseCsvStream };
