import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navigation, CommentsSection } from '../components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchArticle, fetchComments } from '../store/slices/articlesSlice';
import { logout } from '../store/slices/authSlice';
import './Article.css';

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const user = useAppSelector((state) => state.auth.user);
  const article = useAppSelector((state) =>
    state.articles.articles.find(a => a.id === id)
  );
  const comments = useAppSelector((state) => 
    id ? state.articles.comments[id] || [] : []
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchArticle(id));
      dispatch(fetchComments(id));
    }
  }, [dispatch, id]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (!article) {
    return (
      <div className="article-page">
        <main className="article-page__main">
          <div className="article-page__content">
            <button className="article-page__back" onClick={handleBack}>
              ← Back
            </button>
            <div className="article-page__not-found">
              <h2>Article not found</h2>
              <p>The article you're looking for doesn't exist or has been removed.</p>
            </div>
          </div>
        </main>
        <Navigation user={user} onLogout={handleLogout} />
      </div>
    );
  }

  const publishDate = article.publishedAt 
    ? new Date(article.publishedAt).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Draft';

  return (
    <div className="article-page">
      <main className="article-page__main">
        <div className="article-page__content">
          <button className="article-page__back" onClick={handleBack}>
            ← Back
          </button>

          <article className="article-page__article">
            {article.imageUrl && (
              <div className="article-page__hero">
                <img src={article.imageUrl} alt={article.title} />
              </div>
            )}

            <header className="article-page__header">
              <h1 className="article-page__title">{article.title}</h1>
              <div className="article-page__meta">
                <div className="article-page__author">
                  <div className="article-page__author-avatar">
                    {article.author.firstName[0]}{article.author.lastName[0]}
                  </div>
                  <div className="article-page__author-info">
                    <span className="article-page__author-name">
                      {article.author.firstName} {article.author.lastName}
                    </span>
                    <span className="article-page__date">{publishDate}</span>
                  </div>
                </div>
              </div>
            </header>

            <div className="article-page__body">
              {article.body.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {(article.writers.length > 0 || article.reviewers.length > 0) && (
              <footer className="article-page__footer">
                {article.writers.length > 0 && (
                  <div className="article-page__contributors">
                    <span className="article-page__contributors-label">Writers:</span>
                    <div className="article-page__contributors-list">
                      {article.writers.map(writer => (
                        <span key={writer.id} className="article-page__contributor">
                          {writer.firstName} {writer.lastName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {article.reviewers.length > 0 && (
                  <div className="article-page__contributors">
                    <span className="article-page__contributors-label">Reviewed by:</span>
                    <div className="article-page__contributors-list">
                      {article.reviewers.map(reviewer => (
                        <span key={reviewer.id} className="article-page__contributor">
                          {reviewer.firstName} {reviewer.lastName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </footer>
            )}
          </article>

          {/* Comments Section */}
          <CommentsSection articleId={article.id} currentUser={user} comments={comments} />
        </div>
      </main>
      <Navigation user={user} onLogout={handleLogout} />
    </div>
  );
}
