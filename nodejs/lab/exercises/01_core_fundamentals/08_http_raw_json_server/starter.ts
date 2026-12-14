// starter.ts
import http from 'node:http';

/** An Error that also carries the HTTP status to respond with. */
export type HttpError = Error & { statusCode: number };

export async function readJsonBody(
  req: AsyncIterable<Buffer | string>,
  maxBytes = 1024 * 1024,
): Promise<unknown> {
  let chunks: Buffer[] = [];
  let totalSize = 0;
  for await (let chunk of req) {
    let buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalSize += buf.length;
    if (totalSize > maxBytes) {
      let err = new Error("payload too large") as HttpError;
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }
  let raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) {
    return {};
  } else {
    try {
      let result = await JSON.parse(raw);
      return result;
    } catch {
      const parseErr = new Error("parsing failed") as HttpError;
      parseErr.statusCode = 400;
      throw parseErr;
    }
  }
}

export function createRawServer({ maxBytes = 1024 * 1024 }: { maxBytes?: number } = {}): http.Server {
  // TODO: http.createServer(...) handling GET /health, POST /echo, and 404
  throw new Error('Not implemented');
}
