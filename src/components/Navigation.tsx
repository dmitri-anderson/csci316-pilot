import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../types';
import UserCard from './UserCard';

interface NavItem {
  label: string;
  path: string;
}

interface NavigationProps {
  user: User | null;
  onLogout?: () => void;
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Login', path: '/login' },
  { label: 'Register', path: '/register' },
];

export default function Navigation({ user, onLogout }: NavigationProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchQuery);
    // TODO: Implement search functionality
  };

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
        {navItems.map((item) => (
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
