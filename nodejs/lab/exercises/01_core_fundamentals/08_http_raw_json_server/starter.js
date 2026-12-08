async function readJsonBody(req, maxBytes = 1024 * 1024) {
  let chunks = [];
  let totalSize = 0;
  for await (let chunk of req) {
    let buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalSize += buf.length;
    if (totalSize > maxBytes) {
      let err = new Error("payload too large");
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
    } catch (err) {
      err = new Error("parsing failed");
      err.statusCode = 400;
      throw err;
    }
  }
}

function createRawServer({ maxBytes = 1024 * 1024 } = {}) {}

module.exports = { readJsonBody, createRawServer };
