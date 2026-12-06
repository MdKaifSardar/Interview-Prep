// starter.js
const bcrypt = require("bcryptjs");

/**
 * Hashes a plaintext password securely.
 * @param {string} plainText
 * @param {number} [saltRounds=10]
 * @returns {Promise<string>}
 */
async function hashPassword(plainText, saltRounds = 10) {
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
 * @param {string} plainText
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
async function verifyPassword(plainText, hash) {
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

module.exports = { hashPassword, verifyPassword };
