export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export type BlogCategory =
  | '10-Year Rule'
  | 'IRS Tables & Deadlines'
  | 'Beneficiary Types'
  | 'Tax Planning';

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  readingTime: string;
  sections: BlogSection[];
  relatedSlugs: string[];
}
