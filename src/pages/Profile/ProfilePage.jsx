// src/pages/Profile/ProfilePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { useApp } from '../../context/AppContext';
import { BOOKINGS } from '../../utils/data';
import './ProfilePage.css';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState('bookings');

  const MENU_ITEMS = [
    { icon: '📍', label: 'Saved addresses',      sub: '3 addresses saved',       action: () => {} },
    { icon: '🔔', label: 'Notifications',         sub: 'Manage preferences',      action: () => {} },
    { icon: '🎁', label: 'Refer & earn ₹100',    sub: 'Share your referral link', action: () => {} },
    { icon: '🤖', label: 'Help · AI assistant',  sub: 'Chat support 24/7',       action: () => {} },
    { icon: '⭐', label: 'Rate the app',          sub: 'Love FixBuddy? Tell us!', action: () => {} },
    { icon: '🔒', label: 'Privacy & security',   sub: 'Password, data settings', action: () => {} },
    { icon: '🚪', label: 'Log out',               sub: '',                         action: () => navigate('/login'), danger: true },
  ];

  return (
    <div className="page">
      <TopNav title="Profile" />
      <div className="page-content fade-in">

        {/* Profile header */}
        <div className="profile-hero">
          <div className="profile-avatar">{user.initials}</div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-contact">{user.email}</div>
          <div className="profile-contact">{user.phone}</div>
          <button className="btn btn-outline btn-sm" style={{marginTop: 12}}>
            Edit profile
          </button>
        </div>

        {/* Quick stats */}
        <div className="profile-stats">
          <div className="profile-stat" onClick={() => setActiveTab('bookings')}>
            <div className="stat-val">{BOOKINGS.length}</div>
            <div className="stat-label">Bookings</div>
          </div>
          <div className="profile-stat-divider" />
          <div className="profile-stat" onClick={() => navigate('/wallet')}>
            <div className="stat-val">₹{user.walletBalance.toLocaleString()}</div>
            <div className="stat-label">Wallet</div>
          </div>
          <div className="profile-stat-divider" />
          <div className="profile-stat">
            <div className="stat-val">4</div>
            <div className="stat-label">Reviews</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          <button className={`profile-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}>
            My bookings
          </button>
          <button className={`profile-tab ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}>
            Settings
          </button>
        </div>

        {/* Bookings tab */}
        {activeTab === 'bookings' && (
          <div className="profile-bookings slide-up">
            {BOOKINGS.map(b => (
              <div key={b.id} className="booking-card"
                onClick={() => b.status === 'confirmed' && navigate(`/tracking/${b.id}`)}>
                <div className="booking-card-header">
                  <div className="booking-card-info">
                    <div className="booking-card-name">{b.service}</div>
                    <div className="booking-card-date">{b.date}</div>
                    <div className="booking-card-pro">👷 {b.professional}</div>
                  </div>
                  <span className={`status status-${b.status}`}>
                    {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                  </span>
                </div>
                <div className="booking-card-footer">
                  <span className="booking-price">₹{b.price}</span>
                  <div className="booking-actions">
                    {b.status === 'completed' && (
                      <button className="btn btn-ghost btn-sm">Rate service</button>
                    )}
                    {b.status === 'confirmed' && (
                      <>
                        <button className="btn btn-ghost btn-sm">Reschedule</button>
                        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/tracking/${b.id}`)}>
                          Track
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Settings / menu tab */}
        {activeTab === 'menu' && (
          <div className="profile-menu slide-up">
            {MENU_ITEMS.map((item, i) => (
              <div key={i} className={`menu-row ${item.danger ? 'danger' : ''}`} onClick={item.action}>
                <div className="menu-row-icon">{item.icon}</div>
                <div className="menu-row-info">
                  <div className="menu-row-label">{item.label}</div>
                  {item.sub && <div className="menu-row-sub">{item.sub}</div>}
                </div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{color: 'var(--text-hint)', flexShrink: 0}}>
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
            ))}
          </div>
        )}

        {/* Employee CTA */}
        <div className="employee-cta" onClick={() => navigate('/employee')}>
          <div>
            <div className="employee-cta-title">Earn with FixBuddy</div>
            <div className="employee-cta-sub">Register as a service professional →</div>
          </div>
          <span style={{fontSize: 28}}>🔧</span>
        </div>

        <div style={{height: 20}} />
      </div>
      <BottomNav />
    </div>
  );
}
