import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { cacheTag, revalidatePath, revalidateTag } from "next/cache";
import { SEED_ARTICLES, SEED_CATEGORIES } from "./news-seed";
import {
  calculateReadingTime,
  slugify,
  type ArticleBlock,
  type ArticleStatus,
  type ArticleUpsertInput,
  type CardLayoutVariant,
  type NewsArticleRecord,
  type NewsCategoryRecord,
  type NewsSourceRecord,
  type PresentationPreset,
} from "./news-types";

const DATA_DIR = join(process.cwd(), "data");
export const UPLOADS_DIR = join(DATA_DIR, "uploads");
const DB_PATH = join(DATA_DIR, "vra-news.db");

declare global {
  var __vraNewsDb: DatabaseSync | undefined;
  var __vraNewsDbInitialized: boolean | undefined;
}

interface RawArticleRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category_slug: string;
  category_name?: string | null;
  tags_json: string;
  cover_image: string;
  cover_alt: string;
  author: string;
  author_role: string;
  status: string;
  featured: number;
  card_layout: string;
  presentation_preset: string;
  show_toc: number;
  show_key_takeaways: number;
  show_sources: number;
  blocks_json: string;
  sources_json: string;
  seo_title: string;
  seo_description: string;
  seo_keywords_json: string;
  reading_time: number;
  published_at: string | null;
  scheduled_for: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

interface RawCategoryRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
  is_active: number;
  created_at: string;
  updated_at: string;
  article_count?: number;
}

function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapArticleRow(row: RawArticleRow): NewsArticleRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    excerpt: row.excerpt,
    category_slug: row.category_slug,
    category_name: row.category_name ?? undefined,
    tags: safeJsonParse<string[]>(row.tags_json, []),
    cover_image: row.cover_image,
    cover_alt: row.cover_alt,
    author: row.author,
    author_role: row.author_role,
    status: row.status as ArticleStatus,
    featured: row.featured === 1,
    card_layout: (row.card_layout || "standard-card") as CardLayoutVariant,
    presentation_preset: (row.presentation_preset || "image-first") as PresentationPreset,
    show_toc: row.show_toc === 1,
    show_key_takeaways: row.show_key_takeaways === 1,
    show_sources: row.show_sources === 1,
    blocks: safeJsonParse<ArticleBlock[]>(row.blocks_json, []),
    sources: safeJsonParse<NewsSourceRecord[]>(row.sources_json, []),
    seo_title: row.seo_title,
    seo_description: row.seo_description,
    seo_keywords: safeJsonParse<string[]>(row.seo_keywords_json, []),
    reading_time: Number(row.reading_time) || 3,
    published_at: row.published_at,
    scheduled_for: row.scheduled_for,
    deleted_at: row.deleted_at,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function mapCategoryRow(row: RawCategoryRow): NewsCategoryRecord {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    sort_order: Number(row.sort_order) || 0,
    is_active: row.is_active === 1,
    created_at: row.created_at,
    updated_at: row.updated_at,
    article_count:
      typeof row.article_count === "number" ? row.article_count : undefined,
  };
}

function getDb(): DatabaseSync {
  if (!globalThis.__vraNewsDb) {
    mkdirSync(DATA_DIR, { recursive: true });
    mkdirSync(UPLOADS_DIR, { recursive: true });
    const db = new DatabaseSync(DB_PATH);
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA foreign_keys = ON;");
    db.exec("PRAGMA busy_timeout = 5000;");
    globalThis.__vraNewsDb = db;
  }

  const db = globalThis.__vraNewsDb;
  if (!globalThis.__vraNewsDbInitialized) {
    initializeSchemaAndSeed(db);
    globalThis.__vraNewsDbInitialized = true;
  }
  return db;
}

function initializeSchemaAndSeed(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS system_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      category_slug TEXT NOT NULL,
      tags_json TEXT NOT NULL DEFAULT '[]',
      cover_image TEXT NOT NULL DEFAULT '/images/insights/featured-tax.webp',
      cover_alt TEXT NOT NULL DEFAULT '',
      author TEXT NOT NULL DEFAULT 'VRA Editorial Desk',
      author_role TEXT NOT NULL DEFAULT 'Chartered Accountants',
      status TEXT NOT NULL DEFAULT 'draft',
      featured INTEGER NOT NULL DEFAULT 0,
      card_layout TEXT NOT NULL DEFAULT 'standard-card',
      presentation_preset TEXT NOT NULL DEFAULT 'image-first',
      show_toc INTEGER NOT NULL DEFAULT 1,
      show_key_takeaways INTEGER NOT NULL DEFAULT 1,
      show_sources INTEGER NOT NULL DEFAULT 1,
      blocks_json TEXT NOT NULL DEFAULT '[]',
      sources_json TEXT NOT NULL DEFAULT '[]',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      seo_keywords_json TEXT NOT NULL DEFAULT '[]',
      reading_time INTEGER NOT NULL DEFAULT 3,
      published_at TEXT,
      scheduled_for TEXT,
      deleted_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_slug) REFERENCES categories(slug) ON UPDATE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
    CREATE INDEX IF NOT EXISTS idx_articles_status_deleted ON articles(status, deleted_at);
    CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_slug);
    CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_articles_featured ON articles(featured);
  `);

  const now = new Date().toISOString();

  const catCountRow = db
    .prepare("SELECT COUNT(*) AS cnt FROM categories")
    .get() as { cnt: number };

  if ((catCountRow?.cnt ?? 0) === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (id, slug, name, description, sort_order, is_active, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const cat of SEED_CATEGORIES) {
      insertCat.run(
        `cat_${randomUUID().slice(0, 8)}`,
        cat.slug,
        cat.name,
        cat.description,
        cat.sort_order,
        cat.is_active ? 1 : 0,
        now,
        now
      );
    }
  }

  const seededFlag = db
    .prepare("SELECT value FROM system_meta WHERE key = 'seed_v1_applied'")
    .get() as { value: string } | undefined;

  if (!seededFlag) {
    const insertArticle = db.prepare(`
      INSERT INTO articles (
        id, slug, title, subtitle, excerpt, category_slug, tags_json,
        cover_image, cover_alt, author, author_role, status, featured,
        card_layout, presentation_preset, show_toc, show_key_takeaways, show_sources,
        blocks_json, sources_json, seo_title, seo_description, seo_keywords_json,
        reading_time, published_at, scheduled_for, deleted_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const art of SEED_ARTICLES) {
      insertArticle.run(
        `art_${randomUUID().slice(0, 10)}`,
        art.slug,
        art.title,
        art.subtitle,
        art.excerpt,
        art.category_slug,
        JSON.stringify(art.tags ?? []),
        art.cover_image,
        art.cover_alt,
        art.author,
        art.author_role ?? "Chartered Accountants",
        art.status,
        art.featured ? 1 : 0,
        art.card_layout,
        art.presentation_preset,
        art.show_toc ? 1 : 0,
        art.show_key_takeaways ? 1 : 0,
        art.show_sources ? 1 : 0,
        JSON.stringify(art.blocks ?? []),
        JSON.stringify(art.sources ?? []),
        art.seo_title || art.title,
        art.seo_description || art.excerpt,
        JSON.stringify(art.seo_keywords ?? []),
        art.reading_time ?? 4,
        art.published_at ?? now,
        art.scheduled_for ?? null,
        null,
        now,
        now
      );
    }

    db.prepare(
      "INSERT OR REPLACE INTO system_meta (key, value) VALUES ('seed_v1_applied', '1')"
    ).run();
  }
}

function promoteDueScheduledArticles(db: DatabaseSync): void {
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE articles
    SET status = 'published',
        published_at = COALESCE(published_at, scheduled_for, ?),
        updated_at = ?
    WHERE status = 'scheduled'
      AND deleted_at IS NULL
      AND scheduled_for IS NOT NULL
      AND scheduled_for <= ?
  `).run(now, now, now);
}

export function invalidateNewsCache(slugs: string[] = []): void {
  try {
    revalidateTag("news", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath("/sitemap.xml");
    for (const slug of slugs) {
      if (slug) revalidatePath(`/news/${slug}`);
    }
  } catch {
    // Invoked outside a request context (e.g., CLI script) — safe no-op
  }
}

/* =====================================================
   DIRECT PUBLIC QUERIES (used inside cached wrappers & /api/news)
   ===================================================== */

export function queryActiveCategoriesDirect(): NewsCategoryRecord[] {
  const db = getDb();
  promoteDueScheduledArticles(db);
  const rows = db
    .prepare(`
      SELECT c.*,
        (SELECT COUNT(*) FROM articles a
         WHERE a.category_slug = c.slug
           AND a.status = 'published'
           AND a.deleted_at IS NULL) AS article_count
      FROM categories c
      WHERE c.is_active = 1
      ORDER BY c.sort_order ASC, c.name ASC
    `)
    .all() as unknown as RawCategoryRow[];
  return rows.map(mapCategoryRow);
}

export interface PublicArticleQueryOptions {
  category?: string;
  query?: string;
  limit?: number;
  offset?: number;
}

export function queryPublishedArticlesDirect(
  options: PublicArticleQueryOptions = {}
): { articles: NewsArticleRecord[]; total: number } {
  const db = getDb();
  promoteDueScheduledArticles(db);

  const conditions: string[] = ["a.status = 'published'", "a.deleted_at IS NULL"];
  const params: (string | number)[] = [];

  if (options.category && options.category !== "all") {
    conditions.push("a.category_slug = ?");
    params.push(options.category);
  }

  if (options.query && options.query.trim()) {
    const pattern = `%${options.query.trim().toLowerCase()}%`;
    conditions.push(`(
      LOWER(a.title) LIKE ?
      OR LOWER(a.subtitle) LIKE ?
      OR LOWER(a.excerpt) LIKE ?
      OR LOWER(a.tags_json) LIKE ?
      OR LOWER(a.blocks_json) LIKE ?
      OR LOWER(c.name) LIKE ?
    )`);
    params.push(pattern, pattern, pattern, pattern, pattern, pattern);
  }

  const whereClause = conditions.join(" AND ");
  const countRow = db
    .prepare(`
      SELECT COUNT(*) AS cnt
      FROM articles a
      LEFT JOIN categories c ON c.slug = a.category_slug
      WHERE ${whereClause}
    `)
    .get(...params) as { cnt: number };

  const limitClause =
    typeof options.limit === "number" && options.limit > 0
      ? `LIMIT ${Math.floor(options.limit)} OFFSET ${Math.max(0, Math.floor(options.offset ?? 0))}`
      : "";

  const rows = db
    .prepare(`
      SELECT a.*, c.name AS category_name
      FROM articles a
      LEFT JOIN categories c ON c.slug = a.category_slug
      WHERE ${whereClause}
      ORDER BY a.featured DESC, COALESCE(a.published_at, a.created_at) DESC
      ${limitClause}
    `)
    .all(...params) as unknown as RawArticleRow[];

  return {
    articles: rows.map(mapArticleRow),
    total: countRow?.cnt ?? 0,
  };
}

export function queryPublishedArticleBySlugDirect(
  slug: string
): NewsArticleRecord | null {
  const db = getDb();
  promoteDueScheduledArticles(db);
  const row = db
    .prepare(`
      SELECT a.*, c.name AS category_name
      FROM articles a
      LEFT JOIN categories c ON c.slug = a.category_slug
      WHERE a.slug = ?
        AND a.status = 'published'
        AND a.deleted_at IS NULL
      LIMIT 1
    `)
    .get(slug) as unknown as RawArticleRow | undefined;
  return row ? mapArticleRow(row) : null;
}

/* =====================================================
   NEXT.JS 16 CACHED PUBLIC READERS ('use cache')
   ===================================================== */

export async function getActiveCategoriesCached(): Promise<NewsCategoryRecord[]> {
  "use cache";
  cacheTag("news");
  return queryActiveCategoriesDirect();
}

export async function getPublishedArticlesCached(
  options: PublicArticleQueryOptions = {}
): Promise<{ articles: NewsArticleRecord[]; total: number }> {
  "use cache";
  cacheTag("news");
  return queryPublishedArticlesDirect(options);
}

export async function getPublishedArticleBySlugCached(
  slug: string
): Promise<NewsArticleRecord | null> {
  "use cache";
  cacheTag("news");
  return queryPublishedArticleBySlugDirect(slug);
}

export async function getRelatedAndAdjacentArticlesCached(
  articleId: string,
  categorySlug: string
): Promise<{
  related: NewsArticleRecord[];
  previous: NewsArticleRecord | null;
  next: NewsArticleRecord | null;
}> {
  "use cache";
  cacheTag("news");
  const { articles } = queryPublishedArticlesDirect();
  const idx = articles.findIndex((item) => item.id === articleId);
  const previous = idx >= 0 && idx + 1 < articles.length ? articles[idx + 1] : null;
  const next = idx > 0 ? articles[idx - 1] : null;

  const sameCat = articles.filter(
    (item) => item.id !== articleId && item.category_slug === categorySlug
  );
  const fallbackOthers = articles.filter(
    (item) => item.id !== articleId && item.category_slug !== categorySlug
  );
  const related = [...sameCat, ...fallbackOthers].slice(0, 3);

  return { related, previous, next };
}

export async function getHomepageInsightsCached(): Promise<{
  featured: NewsArticleRecord | null;
  latest: NewsArticleRecord[];
}> {
  "use cache";
  cacheTag("news");
  const { articles } = queryPublishedArticlesDirect();
  if (articles.length === 0) {
    return { featured: null, latest: [] };
  }
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const latest = articles.filter((a) => a.id !== featured.id).slice(0, 5);
  return { featured, latest };
}

/* =====================================================
   ADMIN QUERIES & MUTATIONS (ALWAYS UNCACHED)
   ===================================================== */

export interface AdminArticleFilter {
  status?: string;
  category?: string;
  query?: string;
  includeDeleted?: boolean;
  onlyDeleted?: boolean;
}

export function getAdminStats() {
  const db = getDb();
  promoteDueScheduledArticles(db);

  const row = db
    .prepare(`
      SELECT
        SUM(CASE WHEN deleted_at IS NULL THEN 1 ELSE 0 END) AS total_active,
        SUM(CASE WHEN deleted_at IS NULL AND status = 'published' THEN 1 ELSE 0 END) AS published_count,
        SUM(CASE WHEN deleted_at IS NULL AND status = 'draft' THEN 1 ELSE 0 END) AS draft_count,
        SUM(CASE WHEN deleted_at IS NULL AND status = 'scheduled' THEN 1 ELSE 0 END) AS scheduled_count,
        SUM(CASE WHEN deleted_at IS NULL AND status = 'unpublished' THEN 1 ELSE 0 END) AS unpublished_count,
        SUM(CASE WHEN deleted_at IS NULL AND status = 'archived' THEN 1 ELSE 0 END) AS archived_count,
        SUM(CASE WHEN deleted_at IS NULL AND featured = 1 THEN 1 ELSE 0 END) AS featured_count,
        SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) AS trash_count
      FROM articles
    `)
    .get() as Record<string, number | null>;

  const catRow = db
    .prepare("SELECT COUNT(*) AS cnt FROM categories WHERE is_active = 1")
    .get() as { cnt: number };

  return {
    totalActive: row?.total_active ?? 0,
    published: row?.published_count ?? 0,
    drafts: row?.draft_count ?? 0,
    scheduled: row?.scheduled_count ?? 0,
    unpublished: row?.unpublished_count ?? 0,
    archived: row?.archived_count ?? 0,
    featured: row?.featured_count ?? 0,
    trash: row?.trash_count ?? 0,
    activeCategories: catRow?.cnt ?? 0,
  };
}

export function listAdminArticles(
  filter: AdminArticleFilter = {}
): NewsArticleRecord[] {
  const db = getDb();
  promoteDueScheduledArticles(db);

  const conditions: string[] = [];
  const params: string[] = [];

  if (filter.onlyDeleted || filter.status === "trash") {
    conditions.push("a.deleted_at IS NOT NULL");
  } else if (!filter.includeDeleted) {
    conditions.push("a.deleted_at IS NULL");
  }

  if (filter.status && filter.status !== "all" && filter.status !== "trash") {
    conditions.push("a.status = ?");
    params.push(filter.status);
  }

  if (filter.category && filter.category !== "all") {
    conditions.push("a.category_slug = ?");
    params.push(filter.category);
  }

  if (filter.query && filter.query.trim()) {
    const q = `%${filter.query.trim().toLowerCase()}%`;
    conditions.push(
      "(LOWER(a.title) LIKE ? OR LOWER(a.slug) LIKE ? OR LOWER(a.author) LIKE ? OR LOWER(a.tags_json) LIKE ?)"
    );
    params.push(q, q, q, q);
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const rows = db
    .prepare(`
      SELECT a.*, c.name AS category_name
      FROM articles a
      LEFT JOIN categories c ON c.slug = a.category_slug
      ${whereSql}
      ORDER BY a.featured DESC, a.updated_at DESC
    `)
    .all(...params) as unknown as RawArticleRow[];

  return rows.map(mapArticleRow);
}

export function getAdminArticleById(id: string): NewsArticleRecord | null {
  const db = getDb();
  promoteDueScheduledArticles(db);
  const row = db
    .prepare(`
      SELECT a.*, c.name AS category_name
      FROM articles a
      LEFT JOIN categories c ON c.slug = a.category_slug
      WHERE a.id = ?
      LIMIT 1
    `)
    .get(id) as unknown as RawArticleRow | undefined;
  return row ? mapArticleRow(row) : null;
}

export function resolveUniqueSlug(rawSlug: string, excludeId?: string): string {
  const db = getDb();
  const base = slugify(rawSlug) || `insight-${Date.now().toString(36)}`;
  let candidate = base;
  let counter = 2;

  while (true) {
    const existing = db
      .prepare(
        excludeId
          ? "SELECT id FROM articles WHERE slug = ? AND id != ? LIMIT 1"
          : "SELECT id FROM articles WHERE slug = ? LIMIT 1"
      )
      .get(...(excludeId ? [candidate, excludeId] : [candidate])) as
      | { id: string }
      | undefined;

    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

export function createArticle(input: ArticleUpsertInput): NewsArticleRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const id = `art_${randomUUID().slice(0, 10)}`;
  const uniqueSlug = resolveUniqueSlug(input.slug || input.title);

  let resolvedPublishedAt = input.published_at ?? null;
  if (input.status === "published" && !resolvedPublishedAt) {
    resolvedPublishedAt = now;
  }

  const readingTime =
    input.reading_time && input.reading_time > 0
      ? input.reading_time
      : calculateReadingTime(input.blocks ?? [], [
          input.title,
          input.subtitle,
          input.excerpt,
        ]);

  if (input.featured) {
    db.prepare("UPDATE articles SET featured = 0 WHERE featured = 1").run();
  }

  db.prepare(`
    INSERT INTO articles (
      id, slug, title, subtitle, excerpt, category_slug, tags_json,
      cover_image, cover_alt, author, author_role, status, featured,
      card_layout, presentation_preset, show_toc, show_key_takeaways, show_sources,
      blocks_json, sources_json, seo_title, seo_description, seo_keywords_json,
      reading_time, published_at, scheduled_for, deleted_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    uniqueSlug,
    input.title.trim(),
    (input.subtitle || "").trim(),
    (input.excerpt || "").trim(),
    input.category_slug,
    JSON.stringify(input.tags ?? []),
    input.cover_image || "/images/insights/featured-tax.webp",
    input.cover_alt || input.title.trim(),
    input.author || "VRA Editorial Desk",
    input.author_role || "Chartered Accountants",
    input.status || "draft",
    input.featured ? 1 : 0,
    input.card_layout || "standard-card",
    input.presentation_preset || "image-first",
    input.show_toc ? 1 : 0,
    input.show_key_takeaways ? 1 : 0,
    input.show_sources ? 1 : 0,
    JSON.stringify(input.blocks ?? []),
    JSON.stringify(input.sources ?? []),
    (input.seo_title || input.title).trim(),
    (input.seo_description || input.excerpt).trim(),
    JSON.stringify(input.seo_keywords ?? []),
    readingTime,
    resolvedPublishedAt,
    input.scheduled_for ?? null,
    null,
    now,
    now
  );

  const created = getAdminArticleById(id)!;
  invalidateNewsCache([created.slug]);
  return created;
}

export function updateArticle(
  id: string,
  patch: Partial<ArticleUpsertInput>
): NewsArticleRecord | null {
  const db = getDb();
  const existing = getAdminArticleById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextSlug =
    patch.slug !== undefined && patch.slug.trim() !== existing.slug
      ? resolveUniqueSlug(patch.slug, id)
      : existing.slug;

  const nextStatus = patch.status ?? existing.status;
  let nextPublishedAt =
    patch.published_at !== undefined ? patch.published_at : existing.published_at;

  if (nextStatus === "published" && !nextPublishedAt) {
    nextPublishedAt = now;
  }

  const nextBlocks = patch.blocks ?? existing.blocks;
  const nextTitle = patch.title !== undefined ? patch.title.trim() : existing.title;
  const nextSubtitle =
    patch.subtitle !== undefined ? patch.subtitle.trim() : existing.subtitle;
  const nextExcerpt =
    patch.excerpt !== undefined ? patch.excerpt.trim() : existing.excerpt;

  const nextReadingTime =
    patch.reading_time && patch.reading_time > 0
      ? patch.reading_time
      : calculateReadingTime(nextBlocks, [nextTitle, nextSubtitle, nextExcerpt]);

  const nextFeatured =
    patch.featured !== undefined ? patch.featured : existing.featured;

  if (nextFeatured && !existing.featured) {
    db.prepare(
      "UPDATE articles SET featured = 0 WHERE featured = 1 AND id != ?"
    ).run(id);
  }

  db.prepare(`
    UPDATE articles SET
      slug = ?,
      title = ?,
      subtitle = ?,
      excerpt = ?,
      category_slug = ?,
      tags_json = ?,
      cover_image = ?,
      cover_alt = ?,
      author = ?,
      author_role = ?,
      status = ?,
      featured = ?,
      card_layout = ?,
      presentation_preset = ?,
      show_toc = ?,
      show_key_takeaways = ?,
      show_sources = ?,
      blocks_json = ?,
      sources_json = ?,
      seo_title = ?,
      seo_description = ?,
      seo_keywords_json = ?,
      reading_time = ?,
      published_at = ?,
      scheduled_for = ?,
      updated_at = ?
    WHERE id = ?
  `).run(
    nextSlug,
    nextTitle,
    nextSubtitle,
    nextExcerpt,
    patch.category_slug ?? existing.category_slug,
    JSON.stringify(patch.tags ?? existing.tags),
    patch.cover_image ?? existing.cover_image,
    patch.cover_alt ?? existing.cover_alt,
    patch.author ?? existing.author,
    patch.author_role ?? existing.author_role,
    nextStatus,
    nextFeatured ? 1 : 0,
    patch.card_layout ?? existing.card_layout,
    patch.presentation_preset ?? existing.presentation_preset,
    (patch.show_toc ?? existing.show_toc) ? 1 : 0,
    (patch.show_key_takeaways ?? existing.show_key_takeaways) ? 1 : 0,
    (patch.show_sources ?? existing.show_sources) ? 1 : 0,
    JSON.stringify(nextBlocks),
    JSON.stringify(patch.sources ?? existing.sources),
    patch.seo_title ?? existing.seo_title,
    patch.seo_description ?? existing.seo_description,
    JSON.stringify(patch.seo_keywords ?? existing.seo_keywords),
    nextReadingTime,
    nextPublishedAt,
    patch.scheduled_for !== undefined ? patch.scheduled_for : existing.scheduled_for,
    now,
    id
  );

  const updated = getAdminArticleById(id)!;
  invalidateNewsCache([existing.slug, updated.slug]);
  return updated;
}

export function duplicateArticle(id: string): NewsArticleRecord | null {
  const existing = getAdminArticleById(id);
  if (!existing) return null;

  return createArticle({
    slug: `${existing.slug}-copy`,
    title: `${existing.title} (Copy)`,
    subtitle: existing.subtitle,
    excerpt: existing.excerpt,
    category_slug: existing.category_slug,
    tags: [...existing.tags],
    cover_image: existing.cover_image,
    cover_alt: existing.cover_alt,
    author: existing.author,
    author_role: existing.author_role,
    status: "draft",
    featured: false,
    card_layout: existing.card_layout,
    presentation_preset: existing.presentation_preset,
    show_toc: existing.show_toc,
    show_key_takeaways: existing.show_key_takeaways,
    show_sources: existing.show_sources,
    blocks: JSON.parse(JSON.stringify(existing.blocks)),
    sources: JSON.parse(JSON.stringify(existing.sources)),
    seo_title: existing.seo_title,
    seo_description: existing.seo_description,
    seo_keywords: [...existing.seo_keywords],
    reading_time: existing.reading_time,
    published_at: null,
    scheduled_for: null,
  });
}

export function softDeleteArticle(id: string): NewsArticleRecord | null {
  const db = getDb();
  const existing = getAdminArticleById(id);
  if (!existing) return null;
  const now = new Date().toISOString();

  db.prepare(
    "UPDATE articles SET deleted_at = ?, featured = 0, updated_at = ? WHERE id = ?"
  ).run(now, now, id);

  invalidateNewsCache([existing.slug]);
  return getAdminArticleById(id);
}

export function restoreArticle(id: string): NewsArticleRecord | null {
  const db = getDb();
  const existing = getAdminArticleById(id);
  if (!existing) return null;
  const now = new Date().toISOString();

  db.prepare(
    "UPDATE articles SET deleted_at = NULL, status = CASE WHEN status = 'archived' THEN 'draft' ELSE status END, updated_at = ? WHERE id = ?"
  ).run(now, id);

  const restored = getAdminArticleById(id);
  invalidateNewsCache([existing.slug]);
  return restored;
}

export function permanentDeleteArticle(id: string): boolean {
  const db = getDb();
  const existing = getAdminArticleById(id);
  if (!existing) return false;

  const result = db.prepare("DELETE FROM articles WHERE id = ?").run(id);
  invalidateNewsCache([existing.slug]);
  return Number(result.changes) > 0;
}

/* =====================================================
   CATEGORY MANAGEMENT
   ===================================================== */

export function listAllCategories(): NewsCategoryRecord[] {
  const db = getDb();
  const rows = db
    .prepare(`
      SELECT c.*,
        (SELECT COUNT(*) FROM articles a
         WHERE a.category_slug = c.slug AND a.deleted_at IS NULL) AS article_count
      FROM categories c
      ORDER BY c.sort_order ASC, c.name ASC
    `)
    .all() as unknown as RawCategoryRow[];
  return rows.map(mapCategoryRow);
}

export function createCategory(input: {
  name: string;
  slug?: string;
  description?: string;
  sort_order?: number;
  is_active?: boolean;
}): NewsCategoryRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const id = `cat_${randomUUID().slice(0, 8)}`;
  const baseSlug = slugify(input.slug || input.name) || `category-${Date.now()}`;

  let candidate = baseSlug;
  let n = 2;
  while (
    db
      .prepare("SELECT id FROM categories WHERE slug = ? LIMIT 1")
      .get(candidate)
  ) {
    candidate = `${baseSlug}-${n}`;
    n += 1;
  }

  db.prepare(`
    INSERT INTO categories (id, slug, name, description, sort_order, is_active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    candidate,
    input.name.trim(),
    (input.description || "").trim(),
    input.sort_order ?? 99,
    input.is_active === false ? 0 : 1,
    now,
    now
  );

  invalidateNewsCache();
  return listAllCategories().find((c) => c.id === id)!;
}

export function updateCategory(
  id: string,
  patch: Partial<{
    name: string;
    slug: string;
    description: string;
    sort_order: number;
    is_active: boolean;
  }>
): NewsCategoryRecord | null {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM categories WHERE id = ? LIMIT 1")
    .get(id) as unknown as RawCategoryRow | undefined;
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextSlug = patch.slug ? slugify(patch.slug) : existing.slug;

  db.prepare(`
    UPDATE categories SET
      slug = ?,
      name = ?,
      description = ?,
      sort_order = ?,
      is_active = ?,
      updated_at = ?
    WHERE id = ?
  `).run(
    nextSlug,
    patch.name !== undefined ? patch.name.trim() : existing.name,
    patch.description !== undefined ? patch.description.trim() : existing.description,
    patch.sort_order !== undefined ? patch.sort_order : existing.sort_order,
    patch.is_active !== undefined ? (patch.is_active ? 1 : 0) : existing.is_active,
    now,
    id
  );

  invalidateNewsCache();
  return listAllCategories().find((c) => c.id === id) ?? null;
}

export function deleteCategory(id: string): { ok: boolean; reason?: string } {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM categories WHERE id = ? LIMIT 1")
    .get(id) as unknown as RawCategoryRow | undefined;
  if (!existing) return { ok: false, reason: "Category not found" };

  const inUse = db
    .prepare("SELECT COUNT(*) AS cnt FROM articles WHERE category_slug = ?")
    .get(existing.slug) as { cnt: number };

  if ((inUse?.cnt ?? 0) > 0) {
    return {
      ok: false,
      reason: `Cannot delete "${existing.name}" because ${inUse.cnt} article(s) reference it. Reassign those articles first or deactivate the category.`,
    };
  }

  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  invalidateNewsCache();
  return { ok: true };
}
