import { useEffect, useState } from 'react';
import { Navigation } from '../components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchUsers, createUserAsync, deleteUserAsync } from '../store/slices/articlesSlice';
import { logout } from '../store/slices/authSlice';
import type { PublicUser } from '../types';
import './Users.css';

export default function Users() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.user);
  const users = useAppSelector((state) => state.articles.users);
  const loading = useAppSelector((state) => state.articles.loading);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreating) return;

    setIsCreating(true);
    try {
      await dispatch(createUserAsync({
        firstName,
        lastName,
        email,
        password,
        isAdmin,
      })).unwrap();
      
      // Reset form
      setFirstName('');
      setLastName('');
      setEmail('');
      setPassword('');
      setIsAdmin(true);
      setShowCreateModal(false);
    } catch (error) {
      console.error('Failed to create user:', error);
      alert('Failed to create user. Email might already be in use.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteUser = async (user: PublicUser) => {
    if (user.id === currentUser?.id) {
      alert("You cannot delete yourself!");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.firstName} ${user.lastName}? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteUserAsync(user.id)).unwrap();
    } catch (error) {
      console.error('Failed to delete user:', error);
      alert('Failed to delete user. They may have articles or comments.');
    }
  };

  if (!currentUser?.isAdmin) {
    return (
      <div className="users-page">
        <main className="users-page__main">
          <div className="users-page__content">
            <div className="users-page__access-denied">
              <h2>Access Denied</h2>
              <p>Only administrators can access the user management page.</p>
            </div>
          </div>
        </main>
        <Navigation user={currentUser} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="users-page">
      <main className="users-page__main">
        <div className="users-page__content">
          <header className="users-page__header">
            <h1 className="users-page__title">User Management</h1>
            <button 
              className="users-page__create-btn"
              onClick={() => setShowCreateModal(true)}
            >
              + Create User
            </button>
          </header>

          {loading && users.length === 0 ? (
            <div className="users-page__loading">Loading users...</div>
          ) : (
            <div className="users-page__list">
              {users.map((user) => (
                <div key={user.id} className="user-item">
                  <div className="user-item__avatar">
                    {user.firstName[0]}{user.lastName[0]}
                  </div>
                  <div className="user-item__info">
                    <div className="user-item__name">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="user-item__role">
                      {user.isAdmin ? '👑 Admin' : '👤 User'}
                    </div>
                  </div>
                  {user.id !== currentUser?.id && (
                    <button
                      className="user-item__delete"
                      onClick={() => handleDeleteUser(user)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Navigation user={currentUser} onLogout={handleLogout} />

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="modal-backdrop" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2>Create New User</h2>
              <button className="modal__close" onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            <form onSubmit={handleCreateUser} className="modal__form">
              <div className="modal__row">
                <div className="modal__field">
                  <label>First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    disabled={isCreating}
                  />
                </div>
                <div className="modal__field">
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    disabled={isCreating}
                  />
                </div>
              </div>
              <div className="modal__field">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isCreating}
                />
              </div>
              <div className="modal__field">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  disabled={isCreating}
                />
              </div>
              <div className="modal__field modal__field--checkbox">
                <label>
                  <input
                    type="checkbox"
                    checked={isAdmin}
                    onChange={(e) => setIsAdmin(e.target.checked)}
                    disabled={isCreating}
                  />
                  <span>Administrator</span>
                </label>
              </div>
              <div className="modal__actions">
                <button
                  type="button"
                  className="modal__btn modal__btn--cancel"
                  onClick={() => setShowCreateModal(false)}
                  disabled={isCreating}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="modal__btn modal__btn--primary"
                  disabled={isCreating}
                >
                  {isCreating ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

