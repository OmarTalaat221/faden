/**
 * True for exactly the shape a bilingual field takes once the backend ships
 * it — `{ar, en}`, and nothing else in the object. Checked by key set rather
 * than "any object", or this would also swallow ordinary nested objects like
 * `{title, subtitle}` that happen to pass through the same tree.
 */
function isBilingualLeaf(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => key === "ar" || key === "en");
}

/**
 * Resolves one API field to the current locale.
 *
 * The backend has no translation storage yet (see docs/BACKEND-REQUESTS.md),
 * so today every field is still a plain string — `value` is returned
 * untouched. Once a field becomes `{ ar: "...", en: "..." }`, this is the one
 * place that picks the right side of it, falling back to English (then
 * whatever is there) rather than showing nothing if a language is missing.
 */
export function pickLocale(value, locale) {
  if (isBilingualLeaf(value)) {
    return value[locale] ?? value.en ?? value.ar ?? "";
  }
  return value;
}

/**
 * Same resolution, applied to every bilingual-shaped field in a flat object.
 * Fields not listed in `keys` are passed through unchanged.
 */
export function pickLocaleFields(obj, locale, keys) {
  if (!obj) return obj;
  const result = { ...obj };
  for (const key of keys) {
    if (key in result) result[key] = pickLocale(result[key], locale);
  }
  return result;
}

/**
 * Walks an entire API payload and resolves every bilingual leaf it finds,
 * at any depth — banners, list items, nested detail blobs, all of it — so a
 * data.js fetcher needs to call this once rather than naming every field
 * that might eventually become bilingual. Safe to call on today's
 * all-plain-string payloads: nothing in them matches `isBilingualLeaf`, so
 * they come back unchanged.
 */
export function pickLocaleDeep(value, locale) {
  if (isBilingualLeaf(value)) {
    return value[locale] ?? value.en ?? value.ar ?? "";
  }
  if (Array.isArray(value)) {
    return value.map((item) => pickLocaleDeep(item, locale));
  }
  if (value && typeof value === "object") {
    const result = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = pickLocaleDeep(item, locale);
    }
    return result;
  }
  return value;
}
