import type { PublicUser } from './user';

/**
 * Article - news article content
 */
export interface Article {
  id: string;
  title: string;
  body: string;
  imageUrl: string | null;
  author: PublicUser;
  publishedAt: string;
  issueId: string | null;
}

/**
 * Issue - collection of articles
 */
export interface Issue {
  id: string;
  name: string;
  description: string | null;
  publishedAt: string;
  articles: Article[];
}

