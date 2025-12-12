import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation, ArticleCard } from '../components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchArticles, createArticle } from '../store/slices/articlesSlice';
import { logout } from '../store/slices/authSlice';
import { canCreateArticle } from '../utils/permissions';
import './Edit.css';

export default function Edit() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isCreating, setIsCreating] = useState(false);
  
  const user = useAppSelector((state) => state.auth.user);
  const articles = useAppSelector((state) => state.articles.articles);
  const loading = useAppSelector((state) => state.articles.loading);

  useEffect(() => {
    // Include drafts and filter by user permissions for edit page
    dispatch(fetchArticles({ includeDrafts: true, forEditing: true }));
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleArticleClick = (articleId: string) => {
    navigate(`/edit/${articleId}`);
  };

  const handleNewArticle = async () => {
    if (!canCreateArticle(user) || isCreating) return;
    
    setIsCreating(true);
    try {
      const result = await dispatch(createArticle({
        title: 'Untitled Article',
        body: '',
        imageUrl: null,
        publishedAt: null, // Draft - not published yet
      })).unwrap();
      
      // Navigate to edit the new article
      navigate(`/edit/${result.id}`);
    } catch (error) {
      console.error('Failed to create article:', error);
      alert('Failed to create article. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="edit-page">
      <main className="edit-page__main">
        <div className="edit-page__content">
          <header className="edit-page__header">
            <h1 className="edit-page__title">Edit Articles</h1>
            {canCreateArticle(user) && (
              <button 
                className="edit-page__new-btn" 
                onClick={handleNewArticle}
                disabled={isCreating}
              >
                {isCreating ? 'Creating...' : '+ New Article'}
              </button>
            )}
          </header>

          {!user && (
            <div className="edit-page__warning">
              <p>Please log in to view and edit articles.</p>
            </div>
          )}

          {user && !canCreateArticle(user) && (
            <div className="edit-page__info">
              <p>👤 You can view and edit articles you're assigned to. Only admins can create new articles.</p>
            </div>
          )}

          {loading && articles.length === 0 ? (
            <div className="edit-page__loading">Loading articles...</div>
          ) : articles.length === 0 ? (
            <div className="edit-page__empty">
              <p>No articles yet. Create your first article!</p>
            </div>
          ) : (
            <div className="edit-page__articles">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="edit-page__article-wrapper"
                  onClick={() => handleArticleClick(article.id)}
                >
                  <ArticleCard article={article} />
                  <div className="edit-page__article-overlay">
                    <span className="edit-page__edit-icon">✏️</span>
                    <span>Click to edit</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Navigation user={user} onLogout={handleLogout} />
    </div>
  );
}
