/**
 * Public user info - safe to expose to other users
 */
export interface PublicUser {
  id: string;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
  avatarUrl: string | null;
}

/**
 * Full user info - only returned for the authenticated user
 */
export interface User extends PublicUser {
  email: string;
  createdAt: string;
  updatedAt: string;
}

