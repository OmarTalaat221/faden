import { absolutizeUploads } from "@/lib/api-urls";
import { pickLocaleDeep } from "@/lib/i18n";

// The preview is drawn in English, the dashboard's own language, unless the
// iframe is opened with ?locale=ar.
function previewLocale() {
  if (typeof window === "undefined") return "en";
  const requested = new URLSearchParams(window.location.search).get("locale");
  return requested === "ar" ? "ar" : "en";
}

/**
 * A draft the dashboard posts is the raw record as it is being edited: text
 * fields hold `{ ar, en }` and uploaded pictures are "/uploads/..." paths.
 * The site's sections expect what apiGet hands them, so a draft goes through
 * the same two steps first; a bare `{ ar, en }` reaching React is a crash.
 */
export function resolveDraft(draft) {
  if (draft == null) return draft;
  return pickLocaleDeep(absolutizeUploads(draft), previewLocale());
}
