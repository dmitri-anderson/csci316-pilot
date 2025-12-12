import api from './api';
import type { Article, Comment, Issue, PublicUser } from '../types';

// Articles
export async function getArticles(includeDrafts: boolean = false, forEditing: boolean = false): Promise<Article[]> {
  const response = await api.get<Article[]>('/articles', {
    params: { includeDrafts, forEditing }
  });
  return response.data;
}

export async function getArticle(id: string): Promise<Article> {
  const response = await api.get<Article>(`/articles/${id}`);
  return response.data;
}

export interface CreateArticleData {
  title: string;
  body: string;
  imageUrl?: string | null;
  issueId?: number | null;
  publishedAt?: string | null;
}

export async function createArticle(data: CreateArticleData): Promise<Article> {
  const response = await api.post<Article>('/articles', data);
  return response.data;
}

export interface UpdateArticleData {
  title: string;
  body: string;
  imageUrl?: string | null;
  issueId?: number | null;
  publishedAt?: string | null;
  writerIds?: number[];
  reviewerIds?: number[];
}

export async function updateArticle(id: string, data: UpdateArticleData): Promise<Article> {
  const response = await api.put<Article>(`/articles/${id}`, data);
  return response.data;
}

export async function deleteArticle(id: string): Promise<void> {
  await api.delete(`/articles/${id}`);
}

// Comments
export async function getComments(articleId: string): Promise<Comment[]> {
  const response = await api.get<Comment[]>(`/articles/${articleId}/comments`);
  return response.data;
}

export interface CreateCommentData {
  body: string;
}

export async function createComment(articleId: string, data: CreateCommentData): Promise<Comment> {
  const response = await api.post<Comment>(`/articles/${articleId}/comments`, data);
  return response.data;
}

export async function deleteComment(articleId: string, commentId: string): Promise<void> {
  await api.delete(`/articles/${articleId}/comments/${commentId}`);
}

// Issues
export async function getIssues(): Promise<Issue[]> {
  const response = await api.get<Issue[]>('/issues');
  return response.data;
}

export async function getIssue(id: string): Promise<Issue> {
  const response = await api.get<Issue>(`/issues/${id}`);
  return response.data;
}

// Users
export async function getUsers(): Promise<PublicUser[]> {
  const response = await api.get<PublicUser[]>('/users');
  return response.data;
}

export async function getUser(id: string): Promise<PublicUser> {
  const response = await api.get<PublicUser>(`/users/${id}`);
  return response.data;
}

export interface CreateUserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isAdmin?: boolean;
}

export async function createUser(data: CreateUserData): Promise<PublicUser> {
  const response = await api.post<PublicUser>('/users', data);
  return response.data;
}

export async function deleteUser(id: string): Promise<void> {
  await api.delete(`/users/${id}`);
}

