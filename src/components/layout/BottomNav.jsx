// src/components/layout/BottomNav.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

const NAV_ITEMS = [
  {
    path: '/', label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 9.5L11 3L19 9.5V19H14V14H8V19H3V9.5Z"
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
          fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0}/>
      </svg>
    ),
  },
  {
    path: '/bookings', label: 'Bookings',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="4" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.6"
          fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.1 : 0}/>
        <path d="M7 2V6M15 2V6M3 9H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M7 13H11M7 16H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    path: '/wallet', label: 'Wallet',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6"
          fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.1 : 0}/>
        <path d="M2 10H20" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="15.5" cy="15.5" r="1.5" fill="currentColor"/>
        <path d="M6 6V5C6 3.9 6.9 3 8 3H16C17.1 3 18 3.9 18 5V6" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
    ),
  },
  {
    path: '/profile', label: 'Profile',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="7.5" r="3.5" stroke="currentColor" strokeWidth="1.6"
          fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0}/>
        <path d="M3.5 19.5c0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(item => {
        const active = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
        return (
          <button key={item.path} className={`bn-item ${active ? 'active' : ''}`} onClick={() => navigate(item.path)}>
            <span className="bn-icon">{item.icon(active)}</span>
            <span className="bn-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
