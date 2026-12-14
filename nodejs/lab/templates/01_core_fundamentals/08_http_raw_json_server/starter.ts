// starter.ts
import http from 'node:http';

/** An Error that also carries the HTTP status to respond with. */
export type HttpError = Error & { statusCode: number };

export async function readJsonBody(
  req: AsyncIterable<Buffer | string>,
  maxBytes = 1024 * 1024,
): Promise<unknown> {
  // TODO: collect Buffer chunks, enforce maxBytes (413), parse JSON (400 on bad JSON)
  throw new Error('Not implemented');
}

export function createRawServer({ maxBytes = 1024 * 1024 }: { maxBytes?: number } = {}): http.Server {
  // TODO: http.createServer(...) handling GET /health, POST /echo, and 404
  throw new Error('Not implemented');
}
