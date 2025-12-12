import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navigation, SettingsModal, PublishModal } from '../components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchArticle, fetchUsers, updateArticleAsync } from '../store/slices/articlesSlice';
import { logout } from '../store/slices/authSlice';
import type { PublicUser } from '../types';
import { canEditArticle, canPublishArticle, canModifyArticleSettings } from '../utils/permissions';
import './EditArticle.css';

export default function EditArticle() {
  const { uuid } = useParams<{ uuid: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const user = useAppSelector((state) => state.auth.user);
  const article = useAppSelector((state) => 
    state.articles.articles.find(a => a.id === uuid)
  );
  const availableUsers = useAppSelector((state) => state.articles.users);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showPublish, setShowPublish] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
    if (uuid) {
      dispatch(fetchArticle(uuid));
    }
  }, [dispatch, uuid]);

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setBody(article.body);
      setImagePreview(article.imageUrl);
    }
  }, [article]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleBack = () => {
    navigate('/edit');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
  };

  const handleSave = async () => {
    if (!article || isSaving || !canEditArticle(user, article)) return;
    
    setIsSaving(true);
    try {
      await dispatch(updateArticleAsync({
        id: article.id,
        data: {
          title,
          body,
          imageUrl: imagePreview,
          issueId: article.issueId ? parseInt(article.issueId) : null,
          publishedAt: article.publishedAt,
          writerIds: article.writers.map(w => parseInt(w.id)),
          reviewerIds: article.reviewers.map(r => parseInt(r.id)),
        }
      })).unwrap();
      console.log('Article saved successfully');
    } catch (error) {
      console.error('Failed to save article:', error);
      alert('Failed to save article. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = () => {
    setShowPublish(true);
  };

  const handleUnpublish = async () => {
    if (!article || !article.publishedAt || !canPublishArticle(user, article)) return;
    
    const confirmed = window.confirm('Are you sure you want to unpublish this article? It will no longer be visible to readers.');
    if (!confirmed) return;
    
    setIsSaving(true);
    try {
      await dispatch(updateArticleAsync({
        id: article.id,
        data: {
          title,
          body,
          imageUrl: imagePreview,
          issueId: article.issueId ? parseInt(article.issueId) : null,
          publishedAt: null, // Set to null to unpublish
          writerIds: article.writers.map(w => parseInt(w.id)),
          reviewerIds: article.reviewers.map(r => parseInt(r.id)),
        }
      })).unwrap();
      console.log('Article unpublished successfully');
    } catch (error) {
      console.error('Failed to unpublish article:', error);
      alert('Failed to unpublish article. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublishConfirm = async (publishAt: Date | null) => {
    if (!article) return;
    
    const publishedAt = publishAt ? publishAt.toISOString() : new Date().toISOString();
    try {
      await dispatch(updateArticleAsync({
        id: article.id,
        data: {
          title,
          body,
          imageUrl: imagePreview,
          issueId: article.issueId ? parseInt(article.issueId) : null,
          publishedAt,
          writerIds: article.writers.map(w => parseInt(w.id)),
          reviewerIds: article.reviewers.map(r => parseInt(r.id)),
        }
      })).unwrap();
      
      if (publishAt) {
        console.log('Article scheduled for:', publishAt.toISOString());
      } else {
        console.log('Article published immediately');
      }
    } catch (error) {
      console.error('Failed to publish article:', error);
    }
  };

  const handleSettings = () => {
    setShowSettings(true);
  };

  const handleSettingsSave = async (writers: PublicUser[], reviewers: PublicUser[]) => {
    if (!article) return;
    
    try {
      await dispatch(updateArticleAsync({
        id: article.id,
        data: {
          title,
          body,
          imageUrl: imagePreview,
          issueId: article.issueId ? parseInt(article.issueId) : null,
          publishedAt: article.publishedAt,
          writerIds: writers.map(w => parseInt(w.id)),
          reviewerIds: reviewers.map(r => parseInt(r.id)),
        }
      })).unwrap();
      console.log('Article settings saved');
    } catch (error) {
      console.error('Failed to save article settings:', error);
    }
  };

  if (!article) {
    return (
      <div className="edit-article">
        <main className="edit-article__main">
          <div className="edit-article__content">
            <div className="edit-article__not-found">
              <h2>Article not found</h2>
              <button className="edit-article__back-btn" onClick={handleBack}>
                ← Back to Articles
              </button>
            </div>
          </div>
        </main>
        <Navigation user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="edit-article">
      <main className="edit-article__main">
        <div className="edit-article__content">
          {/* Top Action Bar */}
          <div className="edit-article__actions">
            <button className="edit-article__back-btn" onClick={handleBack}>
              ← Back
            </button>
            <div className="edit-article__actions-right">
              {canModifyArticleSettings(user) && (
                <button className="edit-article__btn edit-article__btn--secondary" onClick={handleSettings}>
                  Settings
                </button>
              )}
              {canPublishArticle(user, article) && (
                article.publishedAt ? (
                  <button 
                    className="edit-article__btn edit-article__btn--warning" 
                    onClick={handleUnpublish}
                    disabled={isSaving}
                  >
                    Unpublish
                  </button>
                ) : (
                  <button className="edit-article__btn edit-article__btn--primary" onClick={handlePublish}>
                    Publish
                  </button>
                )
              )}
              {canEditArticle(user, article) && (
                <button 
                  className="edit-article__btn edit-article__btn--accent" 
                  onClick={handleSave}
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              )}
            </div>
          </div>

          {/* Permission Warning */}
          {!canEditArticle(user, article) && (
            <div className="edit-article__warning">
              <p>You don't have permission to edit this article. Only assigned writers and admins can make changes.</p>
            </div>
          )}

          {/* Title Input */}
          <input
            type="text"
            className="edit-article__title-input"
            placeholder="Article title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={!canEditArticle(user, article)}
          />

          {/* Image Upload */}
          <div className="edit-article__image-upload">
            {imagePreview ? (
              <div className="edit-article__image-preview">
                <img src={imagePreview} alt="Article preview" />
                <div className="edit-article__image-overlay">
                  <label className="edit-article__image-change">
                    Change Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      hidden
                    />
                  </label>
                  <button className="edit-article__image-remove" onClick={handleRemoveImage}>
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label className="edit-article__image-placeholder">
                <span className="edit-article__image-icon">📷</span>
                <span className="edit-article__image-text">Click to upload primary image</span>
                <span className="edit-article__image-hint">PNG, JPG, GIF up to 10MB</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </label>
            )}
          </div>

          {/* Body Textarea */}
          <textarea
            className="edit-article__body-input"
            placeholder="Write your article content here..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            disabled={!canEditArticle(user, article)}
          />
        </div>
      </main>
      <Navigation user={user} onLogout={handleLogout} />

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          article={article}
          availableUsers={availableUsers}
          onSave={handleSettingsSave}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Publish Modal */}
      {showPublish && (
        <PublishModal
          article={{ ...article, title, body, imageUrl: imagePreview }}
          onPublish={handlePublishConfirm}
          onClose={() => setShowPublish(false)}
        />
      )}
    </div>
  );
}

