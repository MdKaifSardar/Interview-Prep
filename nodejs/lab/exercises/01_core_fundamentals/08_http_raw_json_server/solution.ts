// solution.ts
import http from 'node:http';

export type HttpError = Error & { statusCode: number };

function httpError(message: string, statusCode: number): HttpError {
  return Object.assign(new Error(message), { statusCode });
}

export async function readJsonBody(
  req: AsyncIterable<Buffer | string>,
  maxBytes = 1024 * 1024,
): Promise<unknown> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > maxBytes) {
      throw httpError('Payload too large', 413);
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch {
    throw httpError('Invalid JSON payload', 400);
  }
}

function sendJson(res: http.ServerResponse, statusCode: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(body);
}

export function createRawServer({ maxBytes = 1024 * 1024 }: { maxBytes?: number } = {}): http.Server {
  return http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0];

    if (req.method === 'GET' && urlPath === '/health') {
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && urlPath === '/echo') {
      try {
        const body = await readJsonBody(req, maxBytes);
        return sendJson(res, 200, { received: body });
      } catch (err) {
        // `err` is `unknown` in TS — narrow it before reading properties
        const status = (err as Partial<HttpError>).statusCode || 400;
        const message = err instanceof Error ? err.message : 'Bad request';
        return sendJson(res, status, { error: message });
      }
    }

    return sendJson(res, 404, { error: 'Not found' });
  });
}
