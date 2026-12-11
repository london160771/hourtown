export const SLUG_LENGTH = 12;
export const SLUG_ALPHABET = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const SLUG_PATTERN = new RegExp(`^[${SLUG_ALPHABET}]{${SLUG_LENGTH}}$`);
const SHARED_PATH = new RegExp(`/c/([${SLUG_ALPHABET}]{${SLUG_LENGTH}})/?(?:[?#].*)?$`);

export function isSlug(value) {
  return typeof value === "string" && SLUG_PATTERN.test(value);
}

export function slugFromLink(text) {
  const value = typeof text === "string" ? text.trim() : "";
  if (isSlug(value)) return value;
  const match = value.match(SHARED_PATH);
  return match ? match[1] : null;
}
