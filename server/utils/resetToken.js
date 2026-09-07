import crypto from "crypto";

// Returns the raw token (sent to the user) and its SHA-256 hash (stored in
// the database), so a leaked database never exposes a usable reset token.
export function generateResetToken() {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
  return { rawToken, hashedToken };
}

export function hashToken(rawToken) {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}
