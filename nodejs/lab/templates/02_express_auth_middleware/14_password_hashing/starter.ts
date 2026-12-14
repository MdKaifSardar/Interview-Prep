// starter.ts
import bcrypt from 'bcryptjs';

/**
 * Hashes a plaintext password securely.
 */
export async function hashPassword(plainText: string, saltRounds = 10): Promise<string> {
  // TODO
  return '';
}

/**
 * Verifies a plaintext password against a stored hash.
 */
export async function verifyPassword(plainText: string, hash: string): Promise<boolean> {
  // TODO
  return false;
}
