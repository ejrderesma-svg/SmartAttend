// src/utils/crypto.js
import CryptoJS from "crypto-js";

const AES_KEY = "8f3b9c71a2e45f10b8d7d3e6a91c4b2e8a1f7d3c5b9e0f2a4c6d8e1f3a5b7c9d";
const TRIPLEDES_KEY = "e2c4a6f8b0d1e3f5a7c9b2d4e6f8a0c2b4d6e8f0a2c4e6f8a0b2d4f6e8a0c2b4";
const RABBIT_KEY = "a132417370f8704961a7a1adbcdfe02ff670bbe56fa726dff33afe15610f8f4c";
const HMAC_KEY = "a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0";
const MAX_AGE_MS = 0;


// ───────────── Hash (one-way, not encryption) ─────────────
export function hashStudentId(studentId) {
  return CryptoJS.SHA256(String(studentId).trim()).toString(CryptoJS.enc.Hex);
}

// ───────────── Create QR token ─────────────
// Pipeline: hash -> AES -> TripleDES -> Rabbit -> HMAC signature
export function createEncryptedQRPayload(studentId, studentName = "") {
  const rawId = String(studentId).trim();

  const payload = {
    idHash: hashStudentId(rawId),
    rawId,
    studentName: String(studentName ?? ""),
    timestamp: Date.now(),
  };

  // Layer 1 (inner): AES
  const aesCiphertext = CryptoJS.AES.encrypt(
    JSON.stringify(payload),
    AES_KEY
  ).toString();

  // Layer 2 (middle): TripleDES
  const tripleDesCiphertext = CryptoJS.TripleDES.encrypt(
    aesCiphertext,
    TRIPLEDES_KEY
  ).toString();

  // Layer 3 (outer): Rabbit (stream cipher)
  const encryptedPayload = CryptoJS.Rabbit.encrypt(
    tripleDesCiphertext,
    RABBIT_KEY
  ).toString();

  // Signature over the final ciphertext
  const signature = CryptoJS.HmacSHA256(encryptedPayload, HMAC_KEY).toString(
    CryptoJS.enc.Hex
  );

  // Only 2 parts now: the hash is inside the encrypted payload, not exposed.
  return `${encryptedPayload}.${signature}`;
}

// ───────────── Read QR token ─────────────
// Pipeline: verify HMAC -> Rabbit -> TripleDES -> AES -> verify hash
export function decryptQRPayload(qrToken) {
  try {
    const parts = String(qrToken).trim().split(".");
    if (parts.length !== 2) return null;

    const [encryptedPayload, providedSignature] = parts;

    // 1. Verify the signature BEFORE decrypting anything
    const calculatedSignature = CryptoJS.HmacSHA256(
      encryptedPayload,
      HMAC_KEY
    ).toString(CryptoJS.enc.Hex);

    if (!constantTimeEqual(calculatedSignature, providedSignature)) {
      return null;
    }

    // 2. Remove the Rabbit layer
    const tripleDesCiphertext = CryptoJS.Rabbit.decrypt(
      encryptedPayload,
      RABBIT_KEY
    ).toString(CryptoJS.enc.Utf8);
    if (!tripleDesCiphertext) return null;

    // 3. Remove the TripleDES layer
    const aesCiphertext = CryptoJS.TripleDES.decrypt(
      tripleDesCiphertext,
      TRIPLEDES_KEY
    ).toString(CryptoJS.enc.Utf8);
    if (!aesCiphertext) return null;

    // 4. Remove the AES layer
    const json = CryptoJS.AES.decrypt(aesCiphertext, AES_KEY).toString(
      CryptoJS.enc.Utf8
    );
    if (!json) return null;

    const payload = JSON.parse(json);
    if (!payload?.rawId) return null;

    // 5. Verify the hash matches the decrypted ID
    if (hashStudentId(payload.rawId) !== payload.idHash) return null;

    // 6. Optional expiry check
    if (MAX_AGE_MS > 0 && Date.now() - Number(payload.timestamp) > MAX_AGE_MS) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  let difference = 0;
  for (let i = 0; i < a.length; i++) {
    difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return difference === 0;
}