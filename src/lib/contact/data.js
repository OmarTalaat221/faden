import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

// `info.items` (address / phone / email) is built by the server from Site
// Settings, so the footer and this page can never show different numbers.
export async function getContactPageData() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/contact/page"), locale);
}
