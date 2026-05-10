// src/pages/Home/Home.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { CATEGORIES, POPULAR_SERVICES, PROMOS } from '../../utils/data';
import { useApp } from '../../context/AppContext';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useApp();
  const [search, setSearch] = useState('');

  const filteredCategories = search
    ? CATEGORIES.filter(c => c.label.toLowerCase().includes(search.toLowerCase()))
    : CATEGORIES;

  return (
    <div className="page">
      <TopNav />
      <div className="page-content">

        {/* Hero */}
        <div className="home-hero">
          <div className="home-hero-inner">
            <div className="home-location">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1C4.07 1 2.5 2.57 2.5 4.5c0 2.72 3.5 6.5 3.5 6.5s3.5-3.78 3.5-6.5C9.5 2.57 7.93 1 6 1Z" fill="currentColor"/></svg>
              Anna Nagar, Chennai
            </div>
            <h1 className="home-hero-title">
              Professional<br/>services<br/>
              <em>at your doorstep</em>
            </h1>
            <div className="hero-chips">
              {['AC Repair', 'Cleaning', 'Plumbing', 'Electrician'].map(chip => (
                <button key={chip} className="hero-chip"
                  onClick={() => navigate(`/category/${CATEGORIES.find(c => c.label === chip || c.label.startsWith(chip.split(' ')[0]))?.id || 'ac-repair'}`)}>
                  {chip}
                </button>
              ))}
            </div>
          </div>
          <div className="hero-blob" />
        </div>

        {/* Search */}
        <div className="home-search-wrap">
          <div className="home-search-bar">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for services..."
            />
            {search && <button className="clear-btn" onClick={() => setSearch('')}>✕</button>}
          </div>
        </div>

        {/* Promo banners */}
        {!search && (
          <div className="section" style={{paddingBottom: 0}}>
            <div className="section-header">
              <span className="section-title">Offers for you</span>
              <span className="see-all">View all</span>
            </div>
          </div>
        )}
        {!search && (
          <div className="hscroll" style={{paddingBottom: 16}}>
            {PROMOS.map((p, i) => (
              <div key={i} className="promo-card">
                <span className="promo-tag">{p.tag}</span>
                <div className="promo-title">{p.title}</div>
                <div className="promo-sub">{p.sub}</div>
              </div>
            ))}
          </div>
        )}

        {/* Categories */}
        <div className="section">
          <div className="section-header">
            <span className="section-title">Browse categories</span>
            <span className="see-all">See all</span>
          </div>
          <div className="categories-grid">
            {filteredCategories.map(cat => (
              <div key={cat.id} className="cat-item" onClick={() => navigate(`/category/${cat.id}`)}>
                <div className="cat-icon">{cat.icon}</div>
                <span className="cat-label">{cat.label}</span>
              </div>
            ))}
          </div>
          {filteredCategories.length === 0 && (
            <p style={{color: 'var(--text-hint)', fontSize: 14, textAlign: 'center', padding: '20px 0'}}>
              No categories found for "{search}"
            </p>
          )}
        </div>

        {/* Popular near you */}
        {!search && (
          <>
            <div className="section" style={{paddingBottom: 0}}>
              <div className="section-header">
                <span className="section-title">Popular near you</span>
                <span className="see-all">See all</span>
              </div>
            </div>
            <div className="hscroll" style={{paddingBottom: 20}}>
              {POPULAR_SERVICES.map(svc => (
                <div key={svc.id} className="popular-card"
                  onClick={() => navigate(`/category/${svc.categoryId}/${svc.id}`)}>
                  <div className="popular-card-img">{svc.icon}</div>
                  <div className="popular-card-body">
                    <div className="popular-card-name">{svc.name}</div>
                    <div className="popular-card-rating">
                      <span className="stars">★</span> {svc.rating} ({svc.reviews})
                    </div>
                    <div className="popular-card-price">From ₹{svc.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Why FixBuddy */}
        {!search && (
          <div className="section why-section">
            <div className="section-title" style={{marginBottom: 16}}>Why FixBuddy?</div>
            <div className="why-grid">
              {[
                { icon: '✅', title: 'Verified pros', sub: 'Background-checked professionals' },
                { icon: '🛡️', title: '30-day warranty', sub: 'On all repairs & services' },
                { icon: '💰', title: 'Clear pricing', sub: 'No hidden charges ever' },
                { icon: '⚡', title: 'Same-day slots', sub: 'Book for today or later' },
              ].map((w, i) => (
                <div key={i} className="why-card">
                  <span className="why-icon">{w.icon}</span>
                  <div className="why-title">{w.title}</div>
                  <div className="why-sub">{w.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        {!search && (
          <div className="home-footer">
            <div className="footer-links">
              {['About us', 'Privacy policy', 'Terms', 'Help', 'Careers'].map(l => (
                <span key={l} className="footer-link">{l}</span>
              ))}
            </div>
            <div className="footer-social">
              {['𝕏', 'in', '📘', '📸'].map((s, i) => (
                <span key={i} className="social-icon">{s}</span>
              ))}
            </div>
            <p className="footer-copy">© 2025 FixBuddy. All rights reserved.</p>
          </div>
        )}

      </div>
      <BottomNav />
    </div>
  );
}
