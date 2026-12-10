// starter.js
/**
 * Express middleware factory validating req.body against a Zod schema.
 * @param {import('zod').ZodSchema} schema
 * @returns {import('express').RequestHandler}
 */
function validateBody(schema) {
  return (req, res, next) => {
    // TODO: Use schema.safeParse(req.body)

    result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(422).json({
        error: "Validation failed",
        details: result.error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        })),
      });
    } else {
      req.validatedBody = result.data;
    }
    next();
  };
}

module.exports = { validateBody };
