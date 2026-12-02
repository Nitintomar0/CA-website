import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NewsArticleClient } from "@/components/news/NewsArticleClient";
import {
  getPublishedArticleBySlugCached,
  getRelatedAndAdjacentArticlesCached,
} from "@/lib/news-db";

export const instant = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vraassociates.in";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlugCached(slug);

  if (!article) {
    return {
      title: "Briefing Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = article.seo_title || article.title;
  const description = article.seo_description || article.excerpt;
  const canonicalUrl = `${SITE_URL}/news/${article.slug}`;
  const ogImage = article.cover_image.startsWith("http")
    ? article.cover_image
    : `${SITE_URL}${article.cover_image}`;

  return {
    title,
    description,
    keywords: article.seo_keywords.length > 0 ? article.seo_keywords : article.tags,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonicalUrl,
      publishedTime: article.published_at || article.created_at,
      modifiedTime: article.updated_at,
      authors: [article.author],
      images: [
        {
          url: ogImage,
          alt: article.cover_alt || article.title,
        },
      ],
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlugCached(slug);

  if (!article) {
    notFound();
  }

  const { related, previous, next } = await getRelatedAndAdjacentArticlesCached(
    article.id,
    article.category_slug
  );

  const canonicalUrl = `${SITE_URL}/news/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.seo_description || article.excerpt,
        image: article.cover_image.startsWith("http")
          ? article.cover_image
          : `${SITE_URL}${article.cover_image}`,
        datePublished: article.published_at || article.created_at,
        dateModified: article.updated_at,
        author: {
          "@type": "Person",
          name: article.author,
        },
        publisher: {
          "@type": "Organization",
          name: "VRA Associates — Chartered Accountants",
          url: SITE_URL,
        },
        mainEntityOfPage: canonicalUrl,
        articleSection: article.category_name || article.category_slug,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "News & Insights",
            item: `${SITE_URL}/news`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewsArticleClient
        article={article}
        relatedArticles={related}
        previous={previous}
        next={next}
      />
      <Footer />
    </>
  );
}
