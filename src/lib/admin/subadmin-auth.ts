import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

export const SUBADMIN_COOKIE = "sc_manager_session";

export interface SubAdminPayload {
  id: string;
  name: string;
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "stone-couper-local-signing-key-2026"
  );
}

function getEncryptionKey(): Buffer {
  return createHash("sha256").update(getSigningSecret()).digest();
}

/**
 * Hash a manager password with scrypt AND append an AES-256-GCM encrypted copy
 * so only the server (for the owner view) can reveal forgotten manager passwords.
 */
export function hashManagerPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");

  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(password, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return `scrypt$${salt}$${derived}$aes$${iv.toString("hex")}$${tag.toString("hex")}$${encrypted.toString("hex")}`;
}

/** Decrypts the AES-256-GCM portion if present (owner-only server view). */
export function decryptManagerPassword(stored: string): string | null {
  const parts = stored.split("$");
  if (parts.length !== 7 || parts[3] !== "aes") return null;
  const [, , , , ivHex, tagHex, dataHex] = parts;
  if (!ivHex || !tagHex || !dataHex) return null;

  try {
    const decipher = createDecipheriv(
      "aes-256-gcm",
      getEncryptionKey(),
      Buffer.from(ivHex, "hex")
    );
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataHex, "hex")),
      decipher.final(),
    ]);
    return decrypted.toString("utf8");
  } catch {
    return null;
  }
}

/** Timing-safe verification against a `scrypt$salt$hash[...]` string. */
export function verifyManagerPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length < 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;

  try {
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(hashHex, "hex");
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

/** Create an HMAC-SHA256 signed session token (base64url payload + signature). */
export function signSubAdminToken(id: string, name: string, ttlDays = 7): string {
  const payload: SubAdminPayload = {
    id,
    name,
    exp: Date.now() + ttlDays * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

/** Verify token signature & expiration. Returns payload or null. */
export function verifySubAdminToken(token: string | undefined): SubAdminPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  try {
    const expectedSig = createHmac("sha256", getSigningSecret())
      .update(encoded)
      .digest("base64url");
    const bufA = Buffer.from(sig);
    const bufB = Buffer.from(expectedSig);
    if (bufA.length !== bufB.length || !timingSafeEqual(bufA, bufB)) {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SubAdminPayload;

    if (!payload.id || !payload.name || typeof payload.exp !== "number") {
      return null;
    }
    if (payload.exp <= Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
