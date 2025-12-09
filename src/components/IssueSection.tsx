import { useState, useRef } from 'react';
import type { Issue } from '../types';
import ArticleCard from './ArticleCard';

interface IssueSectionProps {
  issue: Issue;
}

export default function IssueSection({ issue }: IssueSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const scrollAmount = 320; // Approximately one card width + gap
    const newScrollLeft = carouselRef.current.scrollLeft + 
      (direction === 'left' ? -scrollAmount : scrollAmount);
    carouselRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
  };

  return (
    <section className="issue-section">
      <div className="issue-section__header">
        <div className="issue-section__info">
          <h2 className="issue-section__title">{issue.name}</h2>
          {issue.description && (
            <p className="issue-section__description">{issue.description}</p>
          )}
        </div>
        <div className="issue-section__controls">
          <button
            className="issue-section__arrow"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            className="issue-section__arrow"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>
      <div 
        className="issue-section__carousel"
        ref={carouselRef}
        onScroll={updateScrollState}
      >
        {issue.articles.map((article) => (
          <div key={article.id} className="issue-section__carousel-item">
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
    </section>
  );
}
