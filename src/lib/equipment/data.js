// 19 equipment items - rotate: true means rotate 180deg

import { getLocale } from "next-intl/server";
import { apiGet } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

export async function getEquipmentList() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/equipment"), locale);
}

export async function getEquipmentPageMeta() {
  const locale = await getLocale();
  return pickLocaleDeep(await apiGet("/equipment/meta"), locale);
}
