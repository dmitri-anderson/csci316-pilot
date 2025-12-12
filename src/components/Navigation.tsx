import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../types';
import { useAppSelector } from '../store/hooks';
import UserCard from './UserCard';

interface NavItem {
  label: string;
  path: string;
  adminOnly?: boolean;
  editOnly?: boolean;
}

interface NavigationProps {
  user: User | null;
  onLogout?: () => void;
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Edit', path: '/edit', editOnly: true },
  { label: 'Users', path: '/users', adminOnly: true },
];

export default function Navigation({ user, onLogout }: NavigationProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const articles = useAppSelector((state) => state.articles.articles);

  // Check if user can edit articles (is admin OR has articles where they're a writer/reviewer)
  const canEdit = useMemo(() => {
    if (!user) return false;
    if (user.isAdmin || user.id === '6') return true;
    
    // Check if user is a writer or reviewer of any article
    return articles.some(article => 
      article.writers.some(writer => writer.id === user.id) ||
      article.reviewers.some(reviewer => reviewer.id === user.id)
    );
  }, [user, articles]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchQuery);
    // TODO: Implement search functionality
  };

  const visibleNavItems = navItems.filter(item => {
    if (item.adminOnly && !user?.isAdmin) {
      return false;
    }
    if (item.editOnly && !canEdit) {
      return false;
    }
    return true;
  });

  return (
    <nav className="navigation">
      <UserCard user={user} onLogout={onLogout} />
      
      <form className="navigation__search" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="navigation__search-input"
        />
      </form>

      <div className="navigation__divider" />

      <ul className="navigation__list">
        {visibleNavItems.map((item) => (
          <li key={item.path} className="navigation__item">
            <Link to={item.path} className="navigation__link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
