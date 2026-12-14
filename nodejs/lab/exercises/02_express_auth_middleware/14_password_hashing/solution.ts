// solution.ts
import bcrypt from 'bcryptjs';

export async function hashPassword(plainText: string, saltRounds = 10): Promise<string> {
  return bcrypt.hash(plainText, saltRounds);
}

export async function verifyPassword(plainText: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainText, hash);
}
