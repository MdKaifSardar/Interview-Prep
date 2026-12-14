// starter.ts
import type { RequestHandler } from "express";
import type { ZodSchema } from "zod";

/**
 * Express middleware factory validating req.body against a Zod schema.
 */
export function validateBody(schema: ZodSchema): RequestHandler {
  return (req, res, next) => {
    // TODO: Use schema.safeParse(req.body)

    const result = schema.safeParse(req.body); // was an undeclared global in JS — TS modules are strict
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
