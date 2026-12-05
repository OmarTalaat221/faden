// The news page: a dated piece of writing with one picture, nothing more.
// Stories are written in the dashboard and served by GET /news.

// sanitize-html, not DOMPurify. DOMPurify needs a DOM, so on the server it
// pulls in jsdom — four megabytes of it — and importing this module brought
// the whole homepage down on Vercel while every page that did not touch news
// kept working. This one is a parser, not a DOM, and runs the same in Node
// and in the browser.
import sanitizeHtml from "sanitize-html";
import { cache } from "react";
import { getLocale } from "next-intl/server";

import { apiGetOptional } from "@/lib/api";
import { pickLocaleDeep } from "@/lib/i18n";

/**
 * Every story, newest first. A 404 from an API without the news store is an
 * empty list, not an error.
 *
 * Cached for the render: the article page reads the list as well as the
 * story, and the homepage band reads it too. The cache is per request, so
 * this stays correct even though the resolved locale is baked into the
 * result.
 */
export const getNewsList = cache(async () => {
  const locale = await getLocale();
  const items = await apiGetOptional("/news");
  if (!Array.isArray(items)) return [];

  // Sorted here as well as on the server: the order a reader sees is the
  // point of a news page.
  return pickLocaleDeep(items, locale).sort(
    (a, b) => publishedAt(b).getTime() - publishedAt(a).getTime(),
  );
});

/** One story by its web address. Null when there is no such story. */
export async function getNewsItem(slug) {
  const locale = await getLocale();
  const item = await apiGetOptional(`/news/${encodeURIComponent(slug)}`);
  return item ? pickLocaleDeep(item, locale) : null;
}

/** The banner and contact copy at the top of the page. */
export async function getNewsPageMeta() {
  const locale = await getLocale();
  const meta = await apiGetOptional("/news/meta");
  return pickLocaleDeep(meta ?? {}, locale);
}

/** The date to show and sort by: the one that was set, else when it was made. */
export function publishedAt(item) {
  const value = item?.date || item?.createdAt;
  const parsed = value ? new Date(value) : null;
  return parsed && !Number.isNaN(parsed.getTime()) ? parsed : new Date(0);
}

const NEWS_DATE_LOCALES = { en: "en-GB", ar: "ar-SA" };

/**
 * The date as a reader sees it.
 *
 * The time zone is fixed; the locale used to format it is not, so an Arabic
 * reader sees an Arabic date. Left to the machine, the server would format
 * in one and the browser in another, and React would throw a hydration
 * mismatch on a date that merely looked fine.
 */
export function formatNewsDate(item, locale = "en") {
  const date = publishedAt(item);
  if (date.getTime() === 0) return "";
  return new Intl.DateTimeFormat(NEWS_DATE_LOCALES[locale] || NEWS_DATE_LOCALES.en, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const ARTICLE_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "blockquote",
  "hr",
  "a",
  "code",
  "pre",
];

const HTML_TAG = /<\/?(p|h[1-6]|ul|ol|li|blockquote|br|strong|em|a)\b/i;
const BLANK_LINE = /\n\s*\n/;
const NEWLINE = /\n/g;

/**
 * The body, ready to render.
 *
 * It is written in the dashboard with a rich-text editor, so it arrives as
 * HTML. It is sanitised here rather than trusted: the editor is the only
 * thing meant to write this field, but the field is a string in a database,
 * and anything that can set a string can set a `<script>`. The allow-list
 * above is the editor's own toolbar and nothing beyond it.
 *
 * Anything written before the editor existed is plain text with blank lines
 * between paragraphs, so that still renders — each block becomes a `<p>`.
 */
export function toArticleHtml(body) {
  const text = String(body || "").trim();
  if (!text) return "";

  const html = HTML_TAG.test(text)
    ? text
    : text
        .split(BLANK_LINE)
        .map((block) => block.trim())
        .filter(Boolean)
        .map(
          (block) => `<p>${escapeHtml(block).replace(NEWLINE, "<br />")}</p>`,
        )
        .join("");

  return sanitizeHtml(html, {
    allowedTags: ARTICLE_TAGS,
    // No target: whether a link opens a new tab is a decision for the design,
    // not something a writer sets per link by accident.
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    // A relative href is how the client links to another page of their own
    // site, so it has to survive the scheme check.
    allowProtocolRelative: false,
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
