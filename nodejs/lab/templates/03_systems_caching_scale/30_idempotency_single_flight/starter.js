function createSingleFlight() {}

function createIdempotencyMiddleware(store = new Map()) {}

module.exports = { createSingleFlight, createIdempotencyMiddleware };
