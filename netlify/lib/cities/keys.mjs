import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { DELETE_KEY_BYTES, SLUG_ALPHABET, SLUG_LENGTH } from "../config.mjs";

export function newSlug() {
  return Array.from({ length: SLUG_LENGTH }, () => SLUG_ALPHABET[randomInt(SLUG_ALPHABET.length)]).join("");
}

export function newDeleteKey() {
  return randomBytes(DELETE_KEY_BYTES).toString("base64url");
}

export function hashKey(key) {
  return createHash("sha256").update(key).digest("hex");
}

export function keyMatches(key, storedHash) {
  if (typeof key !== "string" || !key) return false;
  const given = Buffer.from(hashKey(key), "hex");
  const stored = Buffer.from(storedHash, "hex");
  return given.length === stored.length && timingSafeEqual(given, stored);
}

const SLUG_PATTERN = new RegExp(`^[${SLUG_ALPHABET}]{${SLUG_LENGTH}}$`);

export function isSlug(value) {
  return typeof value === "string" && SLUG_PATTERN.test(value);
}
