"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const LABELS = { en: "EN", ar: "AR" };

/**
 * Swaps `/ar` on or off the current path, keeping whatever page the visitor
 * is on (not sending them back to the homepage).
 */
export default function LanguageSwitcher({ tone = "light", className }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("header");

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("flex items-center gap-0.5", className)}
    >
      {routing.locales.map((code, index) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "mx-1 h-3 w-px",
                  tone === "light" ? "bg-white/30" : "bg-[var(--border)]",
                )}
              />
            )}
            <button
              type="button"
              disabled={active}
              aria-current={active ? "true" : undefined}
              onClick={() => router.replace(pathname, { locale: code })}
              className={cn(
                "rounded px-1.5 py-1 text-[12px] font-bold uppercase tracking-wide transition-colors",
                active
                  ? tone === "light"
                    ? "text-white"
                    : "text-[var(--brand-primary)]"
                  : tone === "light"
                    ? "text-white/60 hover:text-white"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
              )}
            >
              {LABELS[code]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
