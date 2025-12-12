import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Article, Issue, PublicUser, Comment } from '../../types';
import * as articlesApi from '../../services/articles';

interface ArticlesState {
  articles: Article[];
  issues: Issue[];
  comments: Record<string, Comment[]>; // articleId -> comments
  users: PublicUser[];
  loading: boolean;
  error: string | null;
}

const initialState: ArticlesState = {
  users: [],
  articles: [],
  comments: {},
  issues: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchArticles = createAsyncThunk(
  'articles/fetchArticles',
  async (params?: { includeDrafts?: boolean; forEditing?: boolean }) => {
    return await articlesApi.getArticles(
      params?.includeDrafts ?? false,
      params?.forEditing ?? false
    );
  }
);

export const fetchArticle = createAsyncThunk(
  'articles/fetchArticle',
  async (id: string) => {
    return await articlesApi.getArticle(id);
  }
);

export const fetchIssues = createAsyncThunk(
  'articles/fetchIssues',
  async () => {
    return await articlesApi.getIssues();
  }
);

export const fetchUsers = createAsyncThunk(
  'articles/fetchUsers',
  async () => {
    return await articlesApi.getUsers();
  }
);

export const fetchComments = createAsyncThunk(
  'articles/fetchComments',
  async (articleId: string) => {
    const comments = await articlesApi.getComments(articleId);
    return { articleId, comments };
  }
);

export const createArticle = createAsyncThunk(
  'articles/createArticle',
  async (data: articlesApi.CreateArticleData) => {
    return await articlesApi.createArticle(data);
  }
);

export const updateArticleAsync = createAsyncThunk(
  'articles/updateArticle',
  async ({ id, data }: { id: string; data: articlesApi.UpdateArticleData }) => {
    return await articlesApi.updateArticle(id, data);
  }
);

export const deleteArticleAsync = createAsyncThunk(
  'articles/deleteArticle',
  async (id: string) => {
    await articlesApi.deleteArticle(id);
    return id;
  }
);

export const createCommentAsync = createAsyncThunk(
  'articles/createComment',
  async ({ articleId, body }: { articleId: string; body: string }) => {
    const comment = await articlesApi.createComment(articleId, { body });
    return { articleId, comment };
  }
);

export const deleteCommentAsync = createAsyncThunk(
  'articles/deleteComment',
  async ({ articleId, commentId }: { articleId: string; commentId: string }) => {
    await articlesApi.deleteComment(articleId, commentId);
    return { articleId, commentId };
  }
);

export const createUserAsync = createAsyncThunk(
  'articles/createUser',
  async (data: articlesApi.CreateUserData) => {
    return await articlesApi.createUser(data);
  }
);

export const deleteUserAsync = createAsyncThunk(
  'articles/deleteUser',
  async (id: string) => {
    await articlesApi.deleteUser(id);
    return id;
  }
);

const articlesSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {
    updateArticle: (state, action: PayloadAction<Article>) => {
      const index = state.articles.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.articles[index] = action.payload;
      }
    },
    addArticle: (state, action: PayloadAction<Article>) => {
      state.articles.unshift(action.payload);
    },
    deleteArticle: (state, action: PayloadAction<string>) => {
      state.articles = state.articles.filter(a => a.id !== action.payload);
    },
    addComment: (state, action: PayloadAction<Comment>) => {
      const articleId = action.payload.articleId;
      if (!state.comments[articleId]) {
        state.comments[articleId] = [];
      }
      state.comments[articleId].push(action.payload);
    },
    deleteComment: (state, action: PayloadAction<{ articleId: string; commentId: string }>) => {
      const { articleId, commentId } = action.payload;
      if (state.comments[articleId]) {
        state.comments[articleId] = state.comments[articleId].filter(c => c.id !== commentId);
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Articles
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload;
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch articles';
      });

    // Fetch Single Article
    builder
      .addCase(fetchArticle.fulfilled, (state, action) => {
        const index = state.articles.findIndex(a => a.id === action.payload.id);
        if (index !== -1) {
          state.articles[index] = action.payload;
        } else {
          state.articles.push(action.payload);
        }
      });

    // Fetch Issues
    builder
      .addCase(fetchIssues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIssues.fulfilled, (state, action) => {
        state.loading = false;
        state.issues = action.payload;
      })
      .addCase(fetchIssues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch issues';
      });

    // Fetch Users
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      });

    // Fetch Comments
    builder
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments[action.payload.articleId] = action.payload.comments;
      });

    // Create Article
    builder
      .addCase(createArticle.fulfilled, (state, action) => {
        state.articles.unshift(action.payload);
      });

    // Update Article
    builder
      .addCase(updateArticleAsync.fulfilled, (state, action) => {
        const index = state.articles.findIndex(a => a.id === action.payload.id);
        if (index !== -1) {
          state.articles[index] = action.payload;
        }
      });

    // Delete Article
    builder
      .addCase(deleteArticleAsync.fulfilled, (state, action) => {
        state.articles = state.articles.filter(a => a.id !== action.payload);
      });

    // Create Comment
    builder
      .addCase(createCommentAsync.fulfilled, (state, action) => {
        const { articleId, comment } = action.payload;
        if (!state.comments[articleId]) {
          state.comments[articleId] = [];
        }
        state.comments[articleId].push(comment);
      });

    // Delete Comment
    builder
      .addCase(deleteCommentAsync.fulfilled, (state, action) => {
        const { articleId, commentId } = action.payload;
        if (state.comments[articleId]) {
          state.comments[articleId] = state.comments[articleId].filter(c => c.id !== commentId);
        }
      });

    // Create User
    builder
      .addCase(createUserAsync.fulfilled, (state, action) => {
        state.users.push(action.payload);
      });

    // Delete User
    builder
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u.id !== action.payload);
      });
  },
});

export const { 
  updateArticle, 
  addArticle, 
  deleteArticle, 
  addComment, 
  deleteComment, 
  setLoading, 
  setError,
  clearError 
} = articlesSlice.actions;

export default articlesSlice.reducer;
