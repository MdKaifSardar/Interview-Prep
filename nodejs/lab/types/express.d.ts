// types/express.d.ts
// "Module augmentation": teaches TypeScript about the custom fields our
// middleware attaches to `req`. Real projects keep this in a file like this one.
// Without it, `req.user = ...` is a type error, because Express's Request type
// doesn't know about `user`.

export interface AuthUser {
  id?: number | string;
  username?: string;
  role?: string;
  [claim: string]: unknown; // JWT payloads can carry extra claims
}

declare global {
  namespace Express {
    interface Request {
      id?: string;              // drill 11, 12 (request tracing)
      startTime?: number;       // drill 11 (response timer)
      validatedBody?: unknown;  // drill 13 (zod validation)
      user?: AuthUser;          // drill 15, 16 (JWT auth + roles)
    }
  }
}
