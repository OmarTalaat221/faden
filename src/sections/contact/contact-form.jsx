"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import {
  MAX_BYTES,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  attachmentProblem,
  canPreview,
  toMb,
} from "@/lib/contact/attachment";
import AttachmentUploader from "./attachment-uploader";

// Posts straight to the public submissions endpoint (no auth), and the
// message lands in the dashboard's Contact Inbox.
const API_URL = (
  process.env.NEXT_PUBLIC_FADEN_API_URL || "https://api.faden.digital/api"
).replace(/\/$/, "");

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function validate(values, t) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = t("errors.fullNameRequired");
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = t("errors.fullNameMinLength");
  }

  if (!values.email.trim()) {
    errors.email = t("errors.emailRequired");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = t("errors.emailInvalid");
  }

  if (!values.phone.trim()) {
    errors.phone = t("errors.phoneRequired");
  } else if (!/^[+\d\s()-]{8,20}$/.test(values.phone)) {
    errors.phone = t("errors.phoneInvalid");
  }

  if (!values.subject.trim()) {
    errors.subject = t("errors.subjectRequired");
  } else if (values.subject.trim().length < 3) {
    errors.subject = t("errors.subjectMinLength");
  }

  if (!values.message.trim()) {
    errors.message = t("errors.messageRequired");
  } else if (values.message.trim().length < 10) {
    errors.message = t("errors.messageMinLength");
  }

  return errors;
}

/**
 * Sends the form, reporting how much of it has gone. fetch cannot report
 * upload progress, so a message with files goes through XMLHttpRequest.
 */
function send({ url, body, headers, onProgress }) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress?.(e.loaded, e.total);
    };
    xhr.onload = () => {
      let data = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        // A proxy refusing the request answers in HTML.
      }
      resolve({ ok: xhr.status >= 200 && xhr.status < 300, status: xhr.status, data });
    };
    xhr.onerror = () => reject(new Error("Network error"));
    xhr.ontimeout = () => reject(new Error("Timed out"));
    xhr.send(body);
  });
}

const fileKey = (file) => `${file.name}:${file.size}:${file.lastModified}`;

export default function ContactForm({ form }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  // { id, file, preview } for each attached file, in the order added.
  const [items, setItems] = useState([]);
  const [notices, setNotices] = useState([]);
  const [progress, setProgress] = useState({});
  const [serverError, setServerError] = useState(null);
  const nextId = useRef(0);

  // Thumbnails are object URLs; each is let go when its file is.
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  useEffect(
    () => () =>
      itemsRef.current.forEach((item) => item.preview && URL.revokeObjectURL(item.preview)),
    [],
  );

  const addFiles = (files) => {
    const next = [...items];
    const turnedAway = [];
    let total = next.reduce((sum, item) => sum + item.file.size, 0);
    const seen = new Set(next.map((item) => fileKey(item.file)));

    for (const file of files) {
      if (seen.has(fileKey(file))) continue;
      const problem = attachmentProblem(file);
      if (problem) {
        turnedAway.push(
          t(`attachments.${problem}`, { name: file.name, size: toMb(MAX_BYTES) }),
        );
        continue;
      }
      if (next.length >= MAX_FILES) {
        turnedAway.push(t("attachments.tooMany", { max: MAX_FILES }));
        break;
      }
      if (total + file.size > MAX_TOTAL_BYTES) {
        turnedAway.push(
          t("attachments.totalTooBig", { name: file.name, size: toMb(MAX_TOTAL_BYTES) }),
        );
        continue;
      }
      seen.add(fileKey(file));
      total += file.size;
      next.push({
        id: `f${nextId.current++}`,
        file,
        preview: canPreview(file) ? URL.createObjectURL(file) : null,
      });
    }

    setItems(next);
    setNotices(turnedAway);
    if (status === "success" || status === "error") setStatus("idle");
  };

  const removeFile = (id) => {
    const gone = items.find((item) => item.id === id);
    if (gone?.preview) URL.revokeObjectURL(gone.preview);
    setItems((prev) => prev.filter((item) => item.id !== id));
    setNotices([]);
  };

  const clearFiles = () => {
    items.forEach((item) => item.preview && URL.revokeObjectURL(item.preview));
    setItems([]);
    setNotices([]);
    setProgress({});
  };

  // The request carries the text fields first, then the files in order, so
  // how far it has got says how far each file has got.
  const trackProgress = (loaded, total) => {
    const sizes = items.map((item) => item.file.size);
    const filesBytes = sizes.reduce((a, b) => a + b, 0);
    let offset = Math.max(0, total - filesBytes);
    const next = {};
    items.forEach((item, i) => {
      const share = (loaded - offset) / Math.max(1, sizes[i]);
      next[item.id] = Math.min(1, Math.max(0, share));
      offset += sizes[i];
    });
    setProgress(next);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "success") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values, t);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setServerError(null);
    setNotices([]);

    try {
      // With files the message goes as multipart, so they all arrive in one
      // request and nothing is left orphaned when a send fails. Without any
      // it stays JSON, exactly as it always has.
      let body;
      const headers = { "Accept-Language": locale };
      if (items.length) {
        body = new FormData();
        Object.entries(values).forEach(([k, v]) => body.append(k, v));
        items.forEach((item) => body.append("attachments", item.file, item.file.name));
        setProgress(Object.fromEntries(items.map((item) => [item.id, 0])));
      } else {
        body = JSON.stringify(values);
        headers["Content-Type"] = "application/json";
      }

      const res = await send({
        url: `${API_URL}/contact/submissions`,
        body,
        headers,
        onProgress: items.length ? trackProgress : undefined,
      });

      if (!res.ok) {
        // The API says in the visitor's language why a file was refused, or
        // that too many messages came from one place; anything else gets the
        // form's own error text.
        const reason = res.data?.error || res.data?.message;
        if (res.status === 413) setServerError(t("attachments.totalTooBig", { size: toMb(MAX_TOTAL_BYTES) }));
        else if ((res.status === 400 || res.status === 429) && typeof reason === "string") setServerError(reason);
        throw new Error(`Submission failed (${res.status})`);
      }

      setStatus("success");
      setValues(INITIAL_VALUES);
      clearFiles();
      setErrors({});
    } catch (err) {
      console.error(err);
      setProgress({});
      setStatus("error");
    }
  };

  const overallPercent = (() => {
    const total = items.reduce((sum, item) => sum + item.file.size, 0);
    if (!total) return 0;
    const done = items.reduce((sum, item) => sum + (progress[item.id] || 0) * item.file.size, 0);
    return Math.round((done / total) * 100);
  })();

  const inputBaseClass =
    "w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20 sm:text-[15px]";

  const inputClass = (fieldName) =>
    `${inputBaseClass} ${
      errors[fieldName]
        ? "border-red-500 focus:border-red-500"
        : "border-[var(--border)] focus:border-[var(--brand-primary)]"
    }`;

  const labelClass =
    "mb-1.5 block text-sm font-normal text-[var(--foreground)]";

  const errorClass = "mt-1 text-xs text-red-600";

  return (
    <div className="h-full">
      <h2 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl md:text-[26px] lg:text-[32px]">
        {form.title}
      </h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-4 md:mt-7"
      >
        {/* Full Name + Email, 2 columns on md+ */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              {form.fields.fullName.label}
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              disabled={status === "loading"}
              autoComplete="name"
              className={inputClass("fullName")}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <p id="fullName-error" className={errorClass}>
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              {form.fields.email.label}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              disabled={status === "loading"}
              autoComplete="email"
              className={inputClass("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className={errorClass}>
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            {form.fields.phone.label}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={values.phone}
            onChange={handleChange}
            disabled={status === "loading"}
            autoComplete="tel"
            className={inputClass("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className={errorClass}>
              {errors.phone}
            </p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className={labelClass}>
            {form.fields.subject.label}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            disabled={status === "loading"}
            className={inputClass("subject")}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && (
            <p id="subject-error" className={errorClass}>
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className={labelClass}>
            {form.fields.message.label}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`${inputClass("message")} resize-y`}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className={errorClass}>
              {errors.message}
            </p>
          )}
        </div>

        <AttachmentUploader
          items={items}
          onAdd={addFiles}
          onRemove={removeFile}
          progress={progress}
          sending={status === "loading"}
          notices={notices}
        />

        {/* Status messages */}
        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{form.successMessage}</span>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {form.errorMessage}
              {serverError && <span className="mt-0.5 block text-red-700/90">{serverError}</span>}
            </span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--brand-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:text-[15px]"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {items.length ? t("sendingFiles", { percent: overallPercent }) : t("sending")}
            </>
          ) : (
            form.submitLabel
          )}
        </button>
      </form>
    </div>
  );
}
