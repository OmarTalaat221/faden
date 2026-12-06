// What the contact form accepts as attachments. The same numbers are checked
// again by the API (fadenback: src/Modules/Website/contact/contact.validation.ts),
// so a file this lets through is never refused there for its size or count.

/** Ten megabytes a file. Anything a visitor sends from a phone fits inside it. */
export const MAX_BYTES = 10 * 1024 * 1024;

/** How many files one message may carry. */
export const MAX_FILES = 5;

/** All the files of one message together. */
export const MAX_TOTAL_BYTES = 25 * 1024 * 1024;

export const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "application/pdf",
];

export const ACCEPT_ATTRIBUTE = ".jpg,.jpeg,.png,.webp,.heic,.heif,.pdf";

/** Megabytes as a whole number, for the limits shown to a visitor. */
export const toMb = (bytes) => Math.round(bytes / (1024 * 1024));

/** A size a person can read, rather than a count of bytes. */
export function readableSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const isPdf = (file) =>
  file.type === "application/pdf" || /\.pdf$/i.test(file.name);

// Pictures the browser can draw as a thumbnail. HEIC only opens in Safari,
// so it gets the same icon as a PDF rather than a broken image.
export const canPreview = (file) =>
  ["image/jpeg", "image/png", "image/webp"].includes(file.type);

/**
 * Why this file cannot be added, as a message key, or null when it can.
 * Count and combined size depend on what is already attached, so they are
 * checked where the list is kept.
 */
export function attachmentProblem(file) {
  if (file.size > MAX_BYTES) return "tooBig";
  // Some browsers report no type for HEIC, so the extension is the fallback.
  const byExtension = /\.(jpe?g|png|webp|heic|heif|pdf)$/i.test(file.name);
  if (!ACCEPTED_TYPES.includes(file.type) && !byExtension) return "wrongType";
  return null;
}
