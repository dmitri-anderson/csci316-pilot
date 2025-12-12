import { Link } from 'react-router-dom';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const previewLength = featured ? 300 : 120;
  const bodyPreview = article.body.length > previewLength 
    ? article.body.slice(0, previewLength) + '...' 
    : article.body;

  return (
    <Link to={`/a/${article.id}`} className={`article-card ${featured ? 'article-card--featured' : ''}`}>
      {article.imageUrl && (
        <div className="article-card__image">
          <img src={article.imageUrl} alt={article.title} />
        </div>
      )}
      <div className="article-card__content">
        <h2 className="article-card__title">{article.title}</h2>
        <p className="article-card__preview">{bodyPreview}</p>
        <p className="article-card__author">
          by {article.author.firstName} {article.author.lastName}
        </p>
      </div>
    </Link>
  );
}
