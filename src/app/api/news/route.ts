import { type NextRequest, NextResponse } from "next/server";
import {
  queryActiveCategoriesDirect,
  queryPublishedArticlesDirect,
} from "@/lib/news-db";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category") || "all";
  const query = searchParams.get("q") || "";
  const limitParam = searchParams.get("limit");
  const offsetParam = searchParams.get("offset");

  try {
    const limit = limitParam
      ? Math.min(50, Math.max(1, Number(limitParam) || 12))
      : undefined;
    const offset = offsetParam ? Math.max(0, Number(offsetParam) || 0) : 0;

    const { articles, total } = queryPublishedArticlesDirect({
      category,
      query,
      limit,
      offset,
    });
    const categories = queryActiveCategoriesDirect();

    return NextResponse.json({
      articles,
      total,
      categories,
    });
  } catch (error) {
    console.error("Error in GET /api/news:", error);
    return NextResponse.json(
      { error: "Unable to load published insights." },
      { status: 500 }
    );
  }
}
