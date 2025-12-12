import type { User } from '../types';
import type { Article } from '../types';

/**
 * Check if user can create new articles
 * Only Admins can create articles
 */
export function canCreateArticle(user: User | null): boolean {
  return user?.isAdmin === true;
}

/**
 * Check if user can edit/modify an article
 * Admins can edit any article
 * Regular users can edit if they are assigned as writer or are the author
 */
export function canEditArticle(user: User | null, article: Article | null): boolean {
  if (!user || !article) return false;
  
  // Admins can edit any article
  if (user.isAdmin) return true;
  
  // Regular users can edit if they are assigned as writer or are the author
  const isAuthor = article.author.id === user.id;
  const isWriter = article.writers.some(w => w.id === user.id);
  return isAuthor || isWriter;
}

/**
 * Check if user can publish/unpublish an article
 * Admins can publish any article
 * Regular users can publish if they are assigned as reviewer
 */
export function canPublishArticle(user: User | null, article: Article | null): boolean {
  if (!user || !article) return false;
  
  // Admins can publish any article
  if (user.isAdmin) return true;
  
  // Regular users can publish if they are assigned as reviewer
  return article.reviewers.some(r => r.id === user.id);
}

/**
 * Check if user can modify article settings (writers, reviewers)
 * Only Admins can modify settings
 */
export function canModifyArticleSettings(user: User | null): boolean {
  return user?.isAdmin === true;
}

