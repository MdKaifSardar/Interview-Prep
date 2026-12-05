# Drill 23: Line-by-Line CSV Stream Parser & Batch Backpressure (Q70)

## Problem Statement
Loading multi-gigabyte CSV files into memory crashes the Node.js process. Streaming chunk-by-chunk, splitting lines safely across chunk boundaries, and flushing batches with async backpressure keeps memory usage constant ($O(1)$).

## Task
Implement `parseCsvStream(readableStream, options)` in `starter.js`.

1. **Chunk-Boundary Line Splitting:**
   - Reads chunks from a readable stream (`for await`).
   - Splits lines on `\n` (trimming `\r\n` and skipping blank lines) without corrupting rows that cross chunk boundaries.
   - Processes any final remaining line sitting in the buffer after the stream finishes.
   - Uses the first non-empty line as CSV headers (`[{ [header]: value }]`).

2. **Two Modes:**
   - **Default Mode (no `options.onBatch`):** Returns a Promise resolving to the array of parsed row objects.
   - **Streaming Batch / Backpressure Mode (`options = { batchSize, onBatch }`):** Flushes parsed rows in batches of `batchSize` by calling `await onBatch(batch)` (pausing stream reads naturally until the consumer finishes), then flushes any remaining rows at the end and returns the total row count.

## Hint
Master Answer Reference: [09-machine-coding-and-challenges.md](../../answers/09-machine-coding-and-challenges.md#70-stream-a-large-file-to-the-client-or-process-a-large-csv-line-by-line-without-loading-it-into-memory)
