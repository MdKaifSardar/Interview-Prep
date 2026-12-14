// starter.ts
import bcrypt from "bcryptjs";

/**
 * Hashes a plaintext password securely.
 */
export async function hashPassword(plainText: string, saltRounds = 10): Promise<string> {
  if (!plainText) {
    return "text not found";
  }
  try {
    let hash = await bcrypt.hash(plainText, saltRounds);
    if (hash) {
      return hash;
    } else {
      return "hashing failed";
    }
  } catch (err) {
    return err;
  }
}

/**
 * Verifies a plaintext password against a stored hash.
 */
export async function verifyPassword(plainText: string, hash: string): Promise<boolean> {
  if (!plainText || !hash) {
    return "plaintext or hash missing";
  }
  try {
    let validation = await bcrypt.compare(plainText, hash);
    return validation;
  } catch (err) {
    return err;
  }
}
