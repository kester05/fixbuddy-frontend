// src/components/layout/TopNav.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TopNav.css';

export default function TopNav({ title, showBack, showSearch, showMenu, backTo, transparent }) {
  const navigate = useNavigate();
  const { notifications } = useApp();

  return (
    <header className={`top-nav ${transparent ? 'transparent' : ''}`}>
      <div className="top-nav-left">
        {showBack ? (
          <button className="icon-btn" onClick={() => backTo ? navigate(backTo) : navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ) : (
          <div className="nav-brand" onClick={() => navigate('/')}>
            <span className="nav-logo">Fix</span><span className="nav-logo-accent">Buddy</span>
          </div>
        )}
        {title && <span className="nav-title">{title}</span>}
      </div>

      <div className="top-nav-right">
        {showSearch && (
          <button className="icon-btn" onClick={() => navigate('/search')}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        )}
        <button className="icon-btn notif-btn" onClick={() => navigate('/notifications')}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 2C6.24 2 4 4.24 4 7v4l-1.5 2H15.5L14 11V7c0-2.76-2.24-5-5-5Z" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M7 14.5c0 1.1.9 2 2 2s2-.9 2-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          {notifications > 0 && <span className="notif-badge">{notifications}</span>}
        </button>
        <button className="icon-btn" onClick={() => navigate('/profile')}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M2.5 16c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </header>
  );
}
