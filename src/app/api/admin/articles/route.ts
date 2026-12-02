import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  createArticle,
  getAdminStats,
  listAdminArticles,
  resolveUniqueSlug,
} from "@/lib/news-db";
import type { ArticleUpsertInput } from "@/lib/news-types";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "all";
  const category = searchParams.get("category") || "all";
  const query = searchParams.get("q") || "";
  const slugCheck = searchParams.get("checkSlug");
  const excludeId = searchParams.get("excludeId") || undefined;

  if (slugCheck !== null) {
    const resolved = resolveUniqueSlug(slugCheck, excludeId);
    return NextResponse.json({
      requested: slugCheck,
      resolved,
      available: resolved === slugCheck,
    });
  }

  const articles = listAdminArticles({
    status,
    category,
    query,
    onlyDeleted: status === "trash",
  });
  const stats = getAdminStats();

  return NextResponse.json({ articles, stats });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<ArticleUpsertInput>;
    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: "Article title is required." },
        { status: 400 }
      );
    }
    if (!body.category_slug?.trim()) {
      return NextResponse.json(
        { error: "Article category is required." },
        { status: 400 }
      );
    }

    const article = createArticle({
      slug: body.slug || body.title,
      title: body.title,
      subtitle: body.subtitle || "",
      excerpt: body.excerpt || "",
      category_slug: body.category_slug,
      tags: Array.isArray(body.tags) ? body.tags : [],
      cover_image: body.cover_image || "/images/insights/featured-tax.webp",
      cover_alt: body.cover_alt || body.title,
      author: body.author || "CA Abhishek Tiwari",
      author_role: body.author_role || "VRA Associates Editorial Desk",
      status: body.status || "draft",
      featured: Boolean(body.featured),
      card_layout: body.card_layout || "standard-card",
      presentation_preset: body.presentation_preset || "image-first",
      show_toc: body.show_toc ?? true,
      show_key_takeaways: body.show_key_takeaways ?? true,
      show_sources: body.show_sources ?? true,
      blocks: Array.isArray(body.blocks) ? body.blocks : [],
      sources: Array.isArray(body.sources) ? body.sources : [],
      seo_title: body.seo_title || body.title,
      seo_description: body.seo_description || body.excerpt || "",
      seo_keywords: Array.isArray(body.seo_keywords) ? body.seo_keywords : [],
      published_at: body.published_at ?? null,
      scheduled_for: body.scheduled_for ?? null,
    });

    return NextResponse.json({ article, stats: getAdminStats() }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/articles failed:", error);
    return NextResponse.json(
      { error: "Failed to create article." },
      { status: 500 }
    );
  }
}
