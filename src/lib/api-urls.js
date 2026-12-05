export const API_URL = (
  process.env.NEXT_PUBLIC_FADEN_API_URL || "https://api.faden.digital/api"
).replace(/\/$/, "");

// Uploaded images live on the API host; everything else ships in /public.
const UPLOADS_ORIGIN = API_URL.replace(/\/api$/, "");

/**
 * Walks a payload once and turns every "/uploads/..." path into an absolute
 * URL on the API host, so components can render `src` as-is whether an image
 * shipped with the site or was uploaded from the dashboard.
 */
export function absolutizeUploads(value) {
  if (typeof value === "string") {
    return value.startsWith("/uploads/") ? UPLOADS_ORIGIN + value : value;
  }
  if (Array.isArray(value)) return value.map(absolutizeUploads);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = absolutizeUploads(v);
    return out;
  }
  return value;
}
