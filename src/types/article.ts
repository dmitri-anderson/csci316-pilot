import type { PublicUser } from './user';

/**
 * Comment - user comment on an article
 */
export interface Comment {
  id: string;
  articleId: string;
  author: PublicUser;
  body: string;
  createdAt: string;
}

/**
 * Article - news article content
 */
export interface Article {
  id: string;
  title: string;
  body: string;
  imageUrl: string | null;
  author: PublicUser;
  writers: PublicUser[];
  reviewers: PublicUser[];
  publishedAt: string | null; // Null for draft articles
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

