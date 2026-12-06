# Drill 08: Raw `node:http` JSON Server & `Buffer` Body Reader (Q18, Q19)

## Problem Statement
Before Express gives you `req.body` and `res.json()`, Node's core `http` module models requests as `Readable` byte streams (`Buffer` chunks) and responses as `Writable` streams. Calling string `+=` across chunks can corrupt multi-byte UTF-8 characters and lets huge payloads exhaust memory.

## Task
Implement `readJsonBody(req, maxBytes)` and `createRawServer({ maxBytes })` in `starter.js`:

1. **`readJsonBody(req, maxBytes = 1024 * 1024)`** (async)
   - Reads chunks from `req`, converts each to `Buffer`, tracks total bytes.
   - If total bytes exceed `maxBytes`, stops reading and throws an `Error` with `err.statusCode = 413`.
   - Joins chunks using `Buffer.concat(chunks).toString('utf8')` so multi-byte UTF-8 sequences split across chunks never corrupt.
   - Returns `{}` for empty body; parses JSON via `JSON.parse`, throwing an `Error` with `err.statusCode = 400` on invalid JSON.

2. **`createRawServer({ maxBytes = 1024 * 1024 } = {})`**
   - Returns an `http.Server` responding with `Content-Type: application/json`:
     - `GET /health` → `200` `{ ok: true }`
     - `POST /echo` → reads body via `readJsonBody(req, maxBytes)` → `200` `{ received: body }` (or `413` / `400` JSON errors)
     - Any other method/route → `404` `{ error: 'Not found' }`
