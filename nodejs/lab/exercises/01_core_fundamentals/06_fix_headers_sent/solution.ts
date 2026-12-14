// solution.ts
import type { Request, Response } from 'express';

type RegisterBody = { username?: string; email?: string };

export function handleRegister(req: Request<{}, unknown, RegisterBody>, res: Response) {
  const { username, email } = req.body || {};

  if (!username) {
    return res.status(400).json({ error: 'Username required' });
  }

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  return res.status(201).json({ success: true, user: { username, email } });
}
