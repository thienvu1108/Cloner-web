/**
 * Light structural checks on payloads before they are written to the repo.
 * A malformed content file would break the next build, so every save is
 * checked against the top-level shape it is replacing.
 */

export class ValidationError extends Error {}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function assertObject(
  value: unknown,
  label: string
): asserts value is Record<string, unknown> {
  if (!isPlainObject(value)) {
    throw new ValidationError(`${label} must be an object.`);
  }
}

/** Requires every key present in `reference` to also exist in `value`. */
export function assertHasKeysOf(
  value: unknown,
  reference: Record<string, unknown>,
  label: string
): void {
  assertObject(value, label);
  const missing = Object.keys(reference).filter((key) => !(key in value));
  if (missing.length > 0) {
    throw new ValidationError(`${label} is missing: ${missing.join(", ")}.`);
  }
}

export function assertNonEmptyString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new ValidationError(`${label} must be a non-empty string.`);
  }
  return value;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function assertSlug(value: unknown): string {
  const slug = assertNonEmptyString(value, "Slug");
  if (!SLUG_PATTERN.test(slug)) {
    throw new ValidationError(
      "Slug may only contain lowercase letters, numbers and single hyphens."
    );
  }
  return slug;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    // Strip combining diacritics so Vietnamese titles slugify cleanly.
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
