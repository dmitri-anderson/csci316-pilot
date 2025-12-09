import { Link } from 'react-router-dom';
import type { User } from '../types';

interface UserCardProps {
  user: User | null;
  onLogout?: () => void;
}

export default function UserCard({ user, onLogout }: UserCardProps) {
  if (!user) {
    return (
      <Link to="/login" className="user-card user-card--login">
        <div className="user-card__avatar">
          <span className="user-card__initials">?</span>
        </div>
        <div className="user-card__info">
          <h3 className="user-card__name">Sign In</h3>
          <p className="user-card__email">Log in to your account</p>
        </div>
      </Link>
    );
  }

  const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  
  return (
    <div className="user-card">
      <div className="user-card__avatar">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
        ) : (
          <span className="user-card__initials">{initials}</span>
        )}
      </div>
      <div className="user-card__info">
        <h3 className="user-card__name">{user.firstName} {user.lastName}</h3>
        <p className="user-card__email">{user.email}</p>
      </div>
      {onLogout && (
        <button 
          className="user-card__logout" 
          onClick={onLogout}
          aria-label="Log out"
        >
          ↪
        </button>
      )}
    </div>
  );
}
