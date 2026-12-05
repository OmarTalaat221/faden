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

function hasText(value) {
  return typeof value === "string" ? value.trim() !== "" : value != null;
}

// An untranslated side is often saved as "" rather than left out, so an empty
// string counts as missing here: /ar shows the English text, not a blank.
function resolveLeaf(value, locale) {
  const other = locale === "ar" ? "en" : "ar";
  for (const key of [locale, other]) {
    if (hasText(value[key])) return value[key];
  }
  return "";
}

/**
 * Resolves one API field to the current locale. A plain string is returned
 * untouched; an `{ ar, en }` field gives the requested side, falling back to
 * the other language rather than showing nothing.
 */
export function pickLocale(value, locale) {
  if (isBilingualLeaf(value)) return resolveLeaf(value, locale);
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
  if (isBilingualLeaf(value)) return resolveLeaf(value, locale);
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
