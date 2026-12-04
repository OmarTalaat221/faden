// Auto-generate 59 clients (client-1.png -> client-58.png)

import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

export async function getClientsList() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/clients"), locale);
}

export async function getClientsPageMeta() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/clients/meta"), locale);
}
