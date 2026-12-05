import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import CtaSection from "@/components/common/cta-section";
import { requirePageVisible } from "@/lib/settings/data";
import { getNewsItem, getNewsList } from "@/lib/news/data";
import MoreNewsSection from "@/sections/news/more-news-section";
import NewsArticleView from "@/sections/news/news-article-view";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getNewsItem(slug);
  if (!item) return { title: "News" };

  return {
    title: item.title,
    description: item.excerpt || undefined,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title,
      description: item.excerpt || undefined,
      images: item.image ? [item.image] : undefined,
    },
  };
}

export default async function Page({ params }) {
  await requirePageVisible("news");

  const { slug } = await params;
  const [item, all, t] = await Promise.all([
    getNewsItem(slug),
    getNewsList(),
    getTranslations("news.page"),
  ]);
  if (!item) notFound();

  const more = (all ?? []).filter((row) => row.slug !== item.slug).slice(0, 3);

  return (
    <>
      <NewsArticleView item={item} />
      <MoreNewsSection items={more} />
      <CtaSection
        secondaryButton={null}
        primaryButton={{ label: t("contactUs"), href: "/contact" }}
      />
    </>
  );
}
