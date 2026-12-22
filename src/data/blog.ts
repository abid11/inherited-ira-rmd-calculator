import { BlogArticle, BlogCategory } from './blogTypes';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export type { BlogArticle, BlogCategory, BlogSection } from './blogTypes';

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  '10-Year Rule',
  'IRS Tables & Deadlines',
  'Beneficiary Types',
  'Tax Planning',
];

export const BLOG_ARTICLES: BlogArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: BlogArticle): BlogArticle[] {
  const mapped = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is BlogArticle => Boolean(item));
  if (mapped.length >= 3) return mapped.slice(0, 3);
  const extras = BLOG_ARTICLES.filter(
    (item) => item.slug !== article.slug && !mapped.some((m) => m.slug === item.slug),
  );
  return [...mapped, ...extras].slice(0, 3);
}
