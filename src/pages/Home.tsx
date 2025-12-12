import { useEffect } from 'react';
import { Navigation, ArticleCard, IssueSection } from '../components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchArticles, fetchIssues } from '../store/slices/articlesSlice';
import { logout } from '../store/slices/authSlice';
import './Home.css';

export default function Home() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const articles = useAppSelector((state) => state.articles.articles);
  const issues = useAppSelector((state) => state.articles.issues);
  const loading = useAppSelector((state) => state.articles.loading);
  const error = useAppSelector((state) => state.articles.error);

  useEffect(() => {
    dispatch(fetchArticles());
    dispatch(fetchIssues());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1, 5);

  if (loading && articles.length === 0) {
    return (
      <div className="home">
        <main className="home__main">
          <div className="home__content">
            <div className="home__loading">Loading articles...</div>
          </div>
        </main>
        <Navigation user={user} onLogout={handleLogout} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="home">
        <main className="home__main">
          <div className="home__content">
            <div className="home__error">
              <p>Error loading articles: {error}</p>
              <button onClick={() => dispatch(fetchArticles())}>Retry</button>
            </div>
          </div>
        </main>
        <Navigation user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="home">
      <main className="home__main">
        <div className="home__content">
          <section className="home__recent">
            <h2 className="home__section-title">Recent Articles</h2>
            
            {/* Featured article - larger */}
            {featuredArticle && (
              <div className="home__featured">
                <ArticleCard article={featuredArticle} featured />
              </div>
            )}
            
            {/* Grid of recent articles */}
            <div className="home__articles-grid">
              {recentArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {articles.length === 0 && (
              <p className="home__empty">No articles yet. Check back soon!</p>
            )}
          </section>

          {/* Issues section */}
          {issues.length > 0 && (
            <section className="home__issues">
              <h2 className="home__section-title">Issues</h2>
              {issues.map((issue) => (
                <IssueSection key={issue.id} issue={issue} />
              ))}
            </section>
          )}
        </div>
      </main>
      <Navigation user={user} onLogout={handleLogout} />
    </div>
  );
}
