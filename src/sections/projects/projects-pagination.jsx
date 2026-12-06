"use client";

import { Link } from "@/i18n/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

function getPagesToShow(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [1];
  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push("...");
  pages.push(total);

  return pages;
}

export default function ProjectsPagination({ page, totalPages, onPageChange }) {
  const t = useTranslations("projects");
  if (totalPages <= 1) return null;

  const pagesToShow = getPagesToShow(page, totalPages);

  const goTo = (p) => {
    if (p < 1 || p > totalPages || p === page) return;
    onPageChange(p);
  };

  return (
    <nav
      aria-label={t("pagination.ariaLabel")}
      className="mt-10 flex items-center justify-center gap-1.5 sm:mt-12 sm:gap-2"
    >
      <button
        type="button"
        onClick={() => goTo(page - 1)}
        disabled={page === 1}
        aria-label={t("pagination.previous")}
        className={cn(
          "grid size-9 place-items-center rounded-md text-muted-foreground transition-colors sm:size-10",
          page === 1
            ? "cursor-not-allowed opacity-40"
            : "hover:bg-muted hover:text-brand-primary",
        )}
      >
        <ChevronLeft size={18} className="rtl:rotate-180" />
      </button>

      {pagesToShow.map((p, idx) =>
        p === "..." ? (
          <span
            key={`ellipsis-${idx}`}
            className="px-2 text-sm text-muted-foreground"
            aria-hidden="true"
          >
            ...
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => goTo(p)}
            aria-label={t("pagination.page", { page: p })}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              "grid size-9 place-items-center rounded-md text-sm font-semibold transition-colors sm:size-10",
              p === page
                ? "text-brand-primary"
                : "text-foreground hover:bg-muted hover:text-brand-primary",
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => goTo(page + 1)}
        disabled={page === totalPages}
        aria-label={t("pagination.next")}
        className={cn(
          "grid size-9 place-items-center rounded-md text-muted-foreground transition-colors sm:size-10",
          page === totalPages
            ? "cursor-not-allowed opacity-40"
            : "hover:bg-muted hover:text-brand-primary",
        )}
      >
        <ChevronRight size={18} className="rtl:rotate-180" />
      </button>
    </nav>
  );
}