// Backwards-compatible exports bridged to the central news-types module
export type {
  ArticleBlock as NewsBlock,
  ArticleStatus,
  CardLayoutVariant,
  NewsArticleRecord as NewsArticle,
  NewsCategoryRecord as NewsCategory,
  PresentationPreset,
} from "@/lib/news-types";

export {
  calculateReadingTime,
  formatPublicationDate,
  slugify,
} from "@/lib/news-types";

import { SEED_CATEGORIES } from "@/lib/news-seed";
import type { ArticleBlock } from "@/lib/news-types";
import { calculateReadingTime } from "@/lib/news-types";

export const newsCategories = SEED_CATEGORIES.map((c) => c.name);

export function getReadingTime(blocks: ArticleBlock[]): number {
  return calculateReadingTime(blocks);
}
