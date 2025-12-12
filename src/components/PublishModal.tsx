import { useState } from 'react';
import type { Article } from '../types';
import './PublishModal.css';

interface PublishModalProps {
  article: Article;
  onPublish: (publishAt: Date | null) => void;
  onClose: () => void;
}

export default function PublishModal({ article, onPublish, onClose }: PublishModalProps) {
  const [publishType, setPublishType] = useState<'now' | 'scheduled'>('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handlePublish = () => {
    if (publishType === 'now') {
      onPublish(null);
    } else {
      if (scheduledDate && scheduledTime) {
        const publishAt = new Date(`${scheduledDate}T${scheduledTime}`);
        onPublish(publishAt);
      }
    }
    onClose();
  };

  const isScheduleValid = publishType === 'now' || (scheduledDate && scheduledTime);

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="publish-modal__backdrop" onClick={handleBackdropClick}>
      <div className="publish-modal">
        <div className="publish-modal__header">
          <h2 className="publish-modal__title">Publish Article</h2>
          <button className="publish-modal__close" onClick={onClose}>×</button>
        </div>

        <div className="publish-modal__content">
          <div className="publish-modal__article-preview">
            <h3 className="publish-modal__article-title">{article.title || 'Untitled Article'}</h3>
            <p className="publish-modal__article-author">
              by {article.author.firstName} {article.author.lastName}
            </p>
          </div>

          <div className="publish-modal__options">
            <label 
              className={`publish-modal__option ${publishType === 'now' ? 'publish-modal__option--selected' : ''}`}
            >
              <input
                type="radio"
                name="publishType"
                value="now"
                checked={publishType === 'now'}
                onChange={() => setPublishType('now')}
                className="publish-modal__radio"
              />
              <div className="publish-modal__option-content">
                <div className="publish-modal__option-icon">🚀</div>
                <div className="publish-modal__option-text">
                  <span className="publish-modal__option-title">Publish Now</span>
                  <span className="publish-modal__option-desc">Make the article live immediately</span>
                </div>
              </div>
            </label>

            <label 
              className={`publish-modal__option ${publishType === 'scheduled' ? 'publish-modal__option--selected' : ''}`}
            >
              <input
                type="radio"
                name="publishType"
                value="scheduled"
                checked={publishType === 'scheduled'}
                onChange={() => setPublishType('scheduled')}
                className="publish-modal__radio"
              />
              <div className="publish-modal__option-content">
                <div className="publish-modal__option-icon">📅</div>
                <div className="publish-modal__option-text">
                  <span className="publish-modal__option-title">Schedule for Later</span>
                  <span className="publish-modal__option-desc">Choose a specific date and time</span>
                </div>
              </div>
            </label>
          </div>

          {publishType === 'scheduled' && (
            <div className="publish-modal__schedule">
              <div className="publish-modal__schedule-field">
                <label className="publish-modal__schedule-label">Date</label>
                <input
                  type="date"
                  className="publish-modal__schedule-input"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={today}
                />
              </div>
              <div className="publish-modal__schedule-field">
                <label className="publish-modal__schedule-label">Time</label>
                <input
                  type="time"
                  className="publish-modal__schedule-input"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                />
              </div>
            </div>
          )}

          {publishType === 'scheduled' && scheduledDate && scheduledTime && (
            <div className="publish-modal__preview-time">
              Will be published on{' '}
              <strong>
                {new Date(`${scheduledDate}T${scheduledTime}`).toLocaleString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </strong>
            </div>
          )}
        </div>

        <div className="publish-modal__footer">
          <button className="publish-modal__btn publish-modal__btn--cancel" onClick={onClose}>
            Cancel
          </button>
          <button 
            className="publish-modal__btn publish-modal__btn--publish" 
            onClick={handlePublish}
            disabled={!isScheduleValid}
          >
            {publishType === 'now' ? 'Publish Now' : 'Schedule'}
          </button>
        </div>
      </div>
    </div>
  );
}

