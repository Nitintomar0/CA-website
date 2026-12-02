import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  duplicateArticle,
  getAdminArticleById,
  getAdminStats,
  permanentDeleteArticle,
  restoreArticle,
  softDeleteArticle,
  updateArticle,
} from "@/lib/news-db";
import type { ArticleUpsertInput } from "@/lib/news-types";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const article = getAdminArticleById(id);
  if (!article) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = (await request.json()) as Partial<ArticleUpsertInput> & {
      action?: string;
    };

    if (body.action === "duplicate") {
      const cloned = duplicateArticle(id);
      if (!cloned) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: cloned, stats: getAdminStats() });
    }

    if (body.action === "restore") {
      const restored = restoreArticle(id);
      if (!restored) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: restored, stats: getAdminStats() });
    }

    if (body.action === "publish") {
      const updated = updateArticle(id, {
        status: "published",
        published_at: new Date().toISOString(),
        scheduled_for: null,
      });
      if (!updated) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: updated, stats: getAdminStats() });
    }

    if (body.action === "unpublish") {
      const updated = updateArticle(id, { status: "unpublished" });
      if (!updated) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: updated, stats: getAdminStats() });
    }

    if (body.action === "archive") {
      const updated = updateArticle(id, { status: "archived", featured: false });
      if (!updated) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: updated, stats: getAdminStats() });
    }

    if (body.action === "feature") {
      const updated = updateArticle(id, { featured: true });
      if (!updated) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: updated, stats: getAdminStats() });
    }

    if (body.action === "unfeature") {
      const updated = updateArticle(id, { featured: false });
      if (!updated) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      return NextResponse.json({ article: updated, stats: getAdminStats() });
    }

    const updated = updateArticle(id, body);
    if (!updated) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }
    return NextResponse.json({ article: updated, stats: getAdminStats() });
  } catch (error) {
    console.error("PATCH /api/admin/articles/[id] failed:", error);
    return NextResponse.json(
      { error: "Failed to update article." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const { searchParams } = new URL(request.url);
  const permanent = searchParams.get("permanent") === "true";

  if (permanent) {
    const deleted = permanentDeleteArticle(id);
    if (!deleted) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }
    return NextResponse.json({
      deleted: true,
      permanent: true,
      stats: getAdminStats(),
    });
  }

  const trashed = softDeleteArticle(id);
  if (!trashed) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
  return NextResponse.json({
    deleted: true,
    permanent: false,
    article: trashed,
    stats: getAdminStats(),
  });
}
