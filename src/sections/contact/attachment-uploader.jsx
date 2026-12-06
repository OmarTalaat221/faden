"use client";

import { Check, CloudUpload, FileText, ImageIcon, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState } from "react";

import {
  ACCEPT_ATTRIBUTE,
  MAX_BYTES,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  isPdf,
  readableSize,
  toMb,
} from "@/lib/contact/attachment";

/**
 * Photos and PDFs sent with a contact message: a drop area, then the files
 * as a list, each with its own progress while the message is being sent.
 *
 * The list itself lives in the form (it is sent with the message); this only
 * draws it and reports what was dropped, picked or removed.
 *
 * `progress` maps an item id to 0..1 while sending. `notices` are the files
 * that were turned away just now, already worded.
 */
export default function AttachmentUploader({
  items,
  onAdd,
  onRemove,
  progress,
  sending,
  notices,
}) {
  const t = useTranslations("contact.attachments");
  const inputId = useId();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  // dragenter and dragleave fire for every child the pointer crosses, so a
  // count, not a flag, says whether it is still over the area.
  const depth = useRef(0);
  const reduceMotion = useReducedMotion();

  const full = items.length >= MAX_FILES;
  const locked = sending || full;
  const used = items.reduce((sum, item) => sum + item.file.size, 0);

  const take = (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length) onAdd(files);
    // The input keeps its own value, so picking the same file again after a
    // removal would not fire a change event without this.
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDragEnter = (e) => {
    if (locked || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    depth.current += 1;
    setDragging(true);
  };
  const onDragOver = (e) => {
    if (locked || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };
  const onDragLeave = () => {
    depth.current = Math.max(0, depth.current - 1);
    if (depth.current === 0) setDragging(false);
  };
  const onDrop = (e) => {
    e.preventDefault();
    depth.current = 0;
    setDragging(false);
    if (!locked) take(e.dataTransfer?.files);
  };

  const rowMotion = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -4, transition: { duration: 0.15 } },
        transition: { type: "spring", stiffness: 320, damping: 28 },
      };

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label
          htmlFor={inputId}
          className="block text-sm font-normal text-[var(--foreground)]"
        >
          {t("label")}{" "}
          <span className="text-[var(--muted-foreground)]">
            {t("optional")}
          </span>
        </label>
        {items.length > 0 && (
          <span className="text-xs text-[var(--muted-foreground)] tabular-nums">
            {t("count", { count: items.length, max: MAX_FILES })}
            <span aria-hidden="true"> · </span>
            <span dir="ltr">
              {readableSize(used)} / {toMb(MAX_TOTAL_BYTES)} MB
            </span>
          </span>
        )}
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple
        accept={ACCEPT_ATTRIBUTE}
        onChange={(e) => take(e.target.files)}
        disabled={locked}
        className="sr-only"
      />

      {/* The drop area is the label for the hidden input, so a click or a
          tap anywhere on it opens the file picker, and Enter on the input
          does the same from the keyboard. */}
      <label
        htmlFor={inputId}
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        aria-disabled={locked}
        className={[
          "group flex items-center gap-4 rounded-md border border-dashed px-4 py-4 transition-colors duration-200 sm:px-5",
          locked
            ? "cursor-not-allowed border-[var(--border)] bg-[var(--surface)]/40 opacity-70"
            : dragging
              ? "cursor-copy border-[var(--brand-primary)] bg-[var(--brand-accent)]/60"
              : "cursor-pointer border-[#d6d2cc] bg-[var(--surface)]/40 hover:border-[var(--brand-primary)]/60 hover:bg-[var(--brand-accent)]/30",
        ].join(" ")}
      >
        <span
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-[var(--brand-primary)] ring-1 ring-black/5 transition-transform duration-200",
            dragging ? "-translate-y-0.5 scale-105" : "group-hover:-translate-y-0.5",
          ].join(" ")}
        >
          <CloudUpload className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0">
          <span className="block text-sm text-[var(--foreground)]">
            {full ? (
              t("full")
            ) : dragging ? (
              t("release")
            ) : (
              <>
                {t("drop")}{" "}
                <span className="font-semibold text-[var(--brand-primary)] underline decoration-[var(--brand-primary)]/30 underline-offset-4 group-hover:decoration-[var(--brand-primary)]">
                  {t("browse")}
                </span>
              </>
            )}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--muted-foreground)]">
            {t("hint", { max: MAX_FILES, size: toMb(MAX_BYTES) })}
          </span>
        </span>
      </label>

      {notices.length > 0 && (
        <ul role="alert" className="mt-2 space-y-0.5">
          {notices.map((notice) => (
            <li key={notice} className="text-xs text-red-600">
              {notice}
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <ul className="mt-3 space-y-2">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const share = progress[item.id];
              const uploading = sending && share !== undefined;
              const done = uploading && share >= 1;
              return (
                <motion.li
                  key={item.id}
                  layout={reduceMotion ? false : "position"}
                  {...rowMotion}
                  className="relative overflow-hidden rounded-md border border-[var(--border)] bg-white"
                >
                  <div className="flex items-center gap-3 px-3 py-2.5">
                    <Thumb item={item} />

                    <div className="min-w-0 flex-1">
                      {/* The row follows the page; only the name keeps its
                          own direction, so a Latin name in Arabic still
                          lines up with the rest. */}
                      <p
                        className="truncate text-sm text-[var(--foreground)]"
                        title={item.file.name}
                      >
                        <bdi>{item.file.name}</bdi>
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted-foreground)] tabular-nums">
                        <span dir="ltr">{readableSize(item.file.size)}</span>
                        {uploading && !done && (
                          <>
                            <span aria-hidden="true"> · </span>
                            {t("uploading", {
                              percent: Math.round(share * 100),
                            })}
                          </>
                        )}
                      </p>
                    </div>

                    {done ? (
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
                        aria-label={t("uploaded")}
                      >
                        <Check className="h-4 w-4" strokeWidth={2.25} />
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        disabled={sending}
                        aria-label={t("remove", { name: item.file.name })}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--muted-foreground)] transition-colors hover:bg-[var(--brand-accent)] hover:text-[var(--brand-primary)] active:scale-95 disabled:pointer-events-none disabled:opacity-40"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {uploading && (
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(share * 100)}
                      aria-label={item.file.name}
                      className="absolute inset-x-0 bottom-0 h-[3px]"
                    >
                      <div
                        className="h-full origin-[left] bg-[var(--brand-primary)] transition-transform duration-200 ease-out rtl:origin-[right]"
                        style={{ transform: `scaleX(${share})` }}
                      />
                    </div>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

function Thumb({ item }) {
  const [broken, setBroken] = useState(false);

  if (item.preview && !broken) {
    return (
      // An object URL from the visitor's own device: next/image cannot
      // optimise it and has no reason to.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.preview}
        alt=""
        onError={() => setBroken(true)}
        className="h-10 w-10 shrink-0 rounded-md object-cover ring-1 ring-black/5"
      />
    );
  }

  const Icon = isPdf(item.file) ? FileText : ImageIcon;
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--brand-accent)] text-[var(--brand-primary)]">
      <Icon className="h-5 w-5" strokeWidth={1.75} />
    </span>
  );
}
