import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between',
        alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.2rem' }}>Polytech Portal -- MERN S7</h1>
        <nav style={{ display: 'flex', gap: '8px' }}>
          {/* The "end" attribute on "/" prevents Home from staying active on "/articles"
          */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' :
            'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active'
            : 'nav-link')}>
            Articles (API)
          </NavLink>
          <NavLink to="/nouveau" className={({ isActive }) => (isActive ? 'nav-link active'
            : 'nav-link')}>
            + Publish
          </NavLink>
          {user ? (
            <button type="button" className="nav-link" onClick={handleLogout}>
              Logout ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active'
              : 'nav-link')}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}