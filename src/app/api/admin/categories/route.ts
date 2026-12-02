import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  createCategory,
  deleteCategory,
  listAllCategories,
  updateCategory,
} from "@/lib/news-db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ categories: listAllCategories() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      slug?: string;
      description?: string;
      sort_order?: number;
      is_active?: boolean;
    };
    if (!body.name?.trim()) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const category = createCategory({
      name: body.name,
      slug: body.slug,
      description: body.description,
      sort_order: body.sort_order,
      is_active: body.is_active ?? true,
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create category." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      name?: string;
      slug?: string;
      description?: string;
      sort_order?: number;
      is_active?: boolean;
    };
    if (!body.id) {
      return NextResponse.json({ error: "Category ID required." }, { status: 400 });
    }
    const category = updateCategory(body.id, body);
    if (!category) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }
    return NextResponse.json({ category });
  } catch {
    return NextResponse.json(
      { error: "Unable to update category." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Category ID required." }, { status: 400 });
  }

  const result = deleteCategory(id);
  if (!result.ok) {
    return NextResponse.json({ error: result.reason }, { status: 400 });
  }
  return NextResponse.json({ deleted: true });
}
