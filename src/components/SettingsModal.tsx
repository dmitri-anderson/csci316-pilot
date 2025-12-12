import { useState } from 'react';
import type { PublicUser, Article } from '../types';
import './SettingsModal.css';

interface SettingsModalProps {
  article: Article;
  availableUsers: PublicUser[];
  onSave: (writers: PublicUser[], reviewers: PublicUser[]) => void;
  onClose: () => void;
}

export default function SettingsModal({ article, availableUsers, onSave, onClose }: SettingsModalProps) {
  const [selectedWriters, setSelectedWriters] = useState<PublicUser[]>(article.writers || []);
  const [selectedReviewers, setSelectedReviewers] = useState<PublicUser[]>(article.reviewers || []);
  const [writerSearch, setWriterSearch] = useState('');
  const [reviewerSearch, setReviewerSearch] = useState('');

  const filterUsers = (search: string, excludeIds: string[]) => {
    return availableUsers.filter(user => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const matchesSearch = fullName.includes(search.toLowerCase());
      const notExcluded = !excludeIds.includes(user.id);
      return matchesSearch && notExcluded;
    });
  };

  const handleAddWriter = (user: PublicUser) => {
    if (!selectedWriters.find(w => w.id === user.id)) {
      setSelectedWriters([...selectedWriters, user]);
    }
    setWriterSearch('');
  };

  const handleRemoveWriter = (userId: string) => {
    setSelectedWriters(selectedWriters.filter(w => w.id !== userId));
  };

  const handleAddReviewer = (user: PublicUser) => {
    if (!selectedReviewers.find(r => r.id === user.id)) {
      setSelectedReviewers([...selectedReviewers, user]);
    }
    setReviewerSearch('');
  };

  const handleRemoveReviewer = (userId: string) => {
    setSelectedReviewers(selectedReviewers.filter(r => r.id !== userId));
  };

  const handleSave = () => {
    onSave(selectedWriters, selectedReviewers);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const writerIds = selectedWriters.map(w => w.id);
  const reviewerIds = selectedReviewers.map(r => r.id);
  const filteredWriterOptions = filterUsers(writerSearch, writerIds);
  const filteredReviewerOptions = filterUsers(reviewerSearch, reviewerIds);

  return (
    <div className="settings-modal__backdrop" onClick={handleBackdropClick}>
      <div className="settings-modal">
        <div className="settings-modal__header">
          <h2 className="settings-modal__title">Article Settings</h2>
          <button className="settings-modal__close" onClick={onClose}>×</button>
        </div>

        <div className="settings-modal__content">
          {/* Writers Section */}
          <div className="settings-modal__section">
            <label className="settings-modal__label">Writers</label>
            <p className="settings-modal__hint">People who can edit this article</p>
            
            <div className="settings-modal__selected">
              {selectedWriters.map(writer => (
                <div key={writer.id} className="settings-modal__tag">
                  <span className="settings-modal__tag-avatar">
                    {writer.firstName[0]}{writer.lastName[0]}
                  </span>
                  <span>{writer.firstName} {writer.lastName}</span>
                  <button 
                    className="settings-modal__tag-remove"
                    onClick={() => handleRemoveWriter(writer.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="settings-modal__search-wrapper">
              <input
                type="text"
                className="settings-modal__search"
                placeholder="Search users to add as writers..."
                value={writerSearch}
                onChange={(e) => setWriterSearch(e.target.value)}
              />
              {writerSearch && filteredWriterOptions.length > 0 && (
                <div className="settings-modal__dropdown">
                  {filteredWriterOptions.map(user => (
                    <button
                      key={user.id}
                      className="settings-modal__dropdown-item"
                      onClick={() => handleAddWriter(user)}
                    >
                      <span className="settings-modal__dropdown-avatar">
                        {user.firstName[0]}{user.lastName[0]}
                      </span>
                      <span>{user.firstName} {user.lastName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Reviewers Section */}
          <div className="settings-modal__section">
            <label className="settings-modal__label">Reviewers</label>
            <p className="settings-modal__hint">People who can review and approve this article</p>
            
            <div className="settings-modal__selected">
              {selectedReviewers.map(reviewer => (
                <div key={reviewer.id} className="settings-modal__tag settings-modal__tag--reviewer">
                  <span className="settings-modal__tag-avatar">
                    {reviewer.firstName[0]}{reviewer.lastName[0]}
                  </span>
                  <span>{reviewer.firstName} {reviewer.lastName}</span>
                  <button 
                    className="settings-modal__tag-remove"
                    onClick={() => handleRemoveReviewer(reviewer.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="settings-modal__search-wrapper">
              <input
                type="text"
                className="settings-modal__search"
                placeholder="Search users to add as reviewers..."
                value={reviewerSearch}
                onChange={(e) => setReviewerSearch(e.target.value)}
              />
              {reviewerSearch && filteredReviewerOptions.length > 0 && (
                <div className="settings-modal__dropdown">
                  {filteredReviewerOptions.map(user => (
                    <button
                      key={user.id}
                      className="settings-modal__dropdown-item"
                      onClick={() => handleAddReviewer(user)}
                    >
                      <span className="settings-modal__dropdown-avatar">
                        {user.firstName[0]}{user.lastName[0]}
                      </span>
                      <span>{user.firstName} {user.lastName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="settings-modal__footer">
          <button className="settings-modal__btn settings-modal__btn--cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="settings-modal__btn settings-modal__btn--save" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

