import { CircleCheck, CircleDotDashed } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/**
 * Whether a project is done or still being built ("Finished" / "In Progress",
 * set per project in the dashboard). Set as a line of text beside the
 * project's other details, never over its photo. Work in progress takes the
 * brand red and a part-drawn circle, so the eye finds what is happening now;
 * finished work closes the circle with a check and stays in
 * the muted tone of the rest of the line.
 */
export default function ProjectStatus({ status, className }) {
  const t = useTranslations("projects.status");
  if (status !== "Finished" && status !== "In Progress") return null;
  const live = status === "In Progress";
  const Icon = live ? CircleDotDashed : CircleCheck;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold",
        live ? "text-[var(--brand-primary)]" : "text-[var(--muted-foreground)]",
        className,
      )}
    >
      <Icon aria-hidden className="size-[1.1em] shrink-0" strokeWidth={2} />
      {t(live ? "inProgress" : "finished")}
    </span>
  );
}
