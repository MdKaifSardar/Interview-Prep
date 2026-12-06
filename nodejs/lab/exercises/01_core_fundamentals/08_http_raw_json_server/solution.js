const http = require('http');

async function readJsonBody(req, maxBytes = 1024 * 1024) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > maxBytes) {
      const err = new Error('Payload too large');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch {
    const err = new Error('Invalid JSON payload');
    err.statusCode = 400;
    throw err;
  }
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(body);
}

function createRawServer({ maxBytes = 1024 * 1024 } = {}) {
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
        const status = err.statusCode || 400;
        return sendJson(res, status, { error: err.message });
      }
    }

    return sendJson(res, 404, { error: 'Not found' });
  });
}

module.exports = { readJsonBody, createRawServer };
