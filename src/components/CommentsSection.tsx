import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { createCommentAsync } from '../store/slices/articlesSlice';
import type { Comment, PublicUser } from '../types';
import './CommentsSection.css';

interface CommentsSectionProps {
  articleId: string;
  currentUser: PublicUser | null;
  comments: Comment[];
}

interface CommentCardProps {
  comment: Comment;
}

function CommentCard({ comment }: CommentCardProps) {
  const timeAgo = getTimeAgo(new Date(comment.createdAt));

  return (
    <div className="comment-card">
      <div className="comment-card__avatar">
        {comment.author.firstName[0]}{comment.author.lastName[0]}
      </div>
      <div className="comment-card__content">
        <div className="comment-card__header">
          <span className="comment-card__author">
            {comment.author.firstName} {comment.author.lastName}
          </span>
          <span className="comment-card__time">{timeAgo}</span>
        </div>
        <p className="comment-card__body">{comment.body}</p>
      </div>
    </div>
  );
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function CommentsSection({ articleId, currentUser, comments }: CommentsSectionProps) {
  const dispatch = useAppDispatch();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await dispatch(createCommentAsync({ articleId, body: newComment.trim() })).unwrap();
      setNewComment('');
    } catch (error) {
      console.error('Failed to post comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="comments-section">
      <h3 className="comments-section__title">
        Comments ({comments.length})
      </h3>

      {currentUser && (
        <form className="comments-section__form" onSubmit={handleSubmit}>
          <div className="comments-section__input-wrapper">
            <div className="comments-section__user-avatar">
              {currentUser.firstName[0]}{currentUser.lastName[0]}
            </div>
            <textarea
              className="comments-section__input"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              disabled={isSubmitting}
            />
          </div>
          <div className="comments-section__actions">
            <button 
              type="submit" 
              className="comments-section__submit"
              disabled={!newComment.trim() || isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post Comment'}
            </button>
          </div>
        </form>
      )}

      <div className="comments-section__list">
        {comments.length === 0 ? (
          <p className="comments-section__empty">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          comments.map(comment => (
            <CommentCard key={comment.id} comment={comment} />
          ))
        )}
      </div>
    </section>
  );
}
