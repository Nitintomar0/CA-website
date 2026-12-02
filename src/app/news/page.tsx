import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NewsPageClient } from "@/components/news/NewsPageClient";
import {
  getActiveCategoriesCached,
  getPublishedArticlesCached,
} from "@/lib/news-db";

export const metadata: Metadata = {
  title: "News & Insights | VRA Associates",
  description:
    "Editorial briefings on GST collections, CBIC notifications, income tax planning, ICAI technical guides, and corporate regulatory updates from VRA Associates — Chartered Accountants.",
  openGraph: {
    title: "News & Insights | VRA Associates — Chartered Accountants",
    description:
      "Firm-approved regulatory intelligence, statutory tax briefings, and business advisory perspectives from VRA Associates.",
    type: "website",
  },
};

export default async function NewsPage() {
  const [{ articles }, categories] = await Promise.all([
    getPublishedArticlesCached(),
    getActiveCategoriesCached(),
  ]);

  return (
    <>
      <Header />
      <Suspense
        fallback={
          <div style={{ minHeight: "75vh", background: "#f4f1ea", color: "#17243a", display: "grid", placeItems: "center" }}>
            Loading editorial briefings...
          </div>
        }
      >
        <NewsPageClient articles={articles} categories={categories} />
      </Suspense>
      <Footer />
    </>
  );
}
