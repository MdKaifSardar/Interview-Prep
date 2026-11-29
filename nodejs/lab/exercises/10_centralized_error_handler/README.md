# Drill 10: Production-Grade Centralized Error Handler (Q35, Q67)

## Problem Statement
A basic error handler only checks `isOperational`. In high-scale production systems, error handlers must handle stream interruptions, malformed payloads, request tracing, and field validation while preventing internal crash leaks.

## Requirements
Implement `centralErrorHandler(err, req, res, next)` in `starter.js`:

1. **Guard `res.headersSent`:**
   - If `res.headersSent` is `true`, delegate immediately to Express's built-in error handler: `return next(err)`. Do not attempt to send headers again.

2. **Malformed JSON Payload (`SyntaxError`):**
   - If `err` is a `SyntaxError` with `err.status === 400` and `'body' in err`, format it as a 400 operational error:
     - `status: 'fail'`
     - `message: 'Malformed JSON payload'`

3. **Operational vs Unexpected (Programmer) Errors:**
   - **Operational (`err.isOperational === true`):**
     - HTTP Status: `err.statusCode` (default `400` if not set)
     - Response Body:
       - `status: 'fail'` (for 4xx) or `'error'` (for 5xx)
       - `message: err.message`
   - **Unexpected (`err.isOperational` falsy):**
     - HTTP Status: `500`
     - Response Body:
       - `status: 'error'`
       - `message: 'Internal server error'` (never leak raw error messages or stack traces)

4. **Request Tracing Correlation (`req.id`):**
   - If `req.id` exists on the request, include `requestId: req.id` in the JSON response payload.

5. **Validation Details:**
   - If `err.details` is present, include `details: err.details` in the response payload.
