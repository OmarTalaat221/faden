import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

export async function getAboutLeadership() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/about/leadership"), locale);
}
