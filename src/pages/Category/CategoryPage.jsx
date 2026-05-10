// src/pages/Category/CategoryPage.jsx
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { SERVICES, CATEGORIES } from '../../utils/data';
import './CategoryPage.css';

const FILTERS = ['All', 'Most popular', 'Price: Low to high', 'Top rated', 'Fastest'];

export default function CategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const category = SERVICES[categoryId] || SERVICES['ac-repair'];
  const catMeta = CATEGORIES.find(c => c.id === categoryId);

  const sortedItems = [...category.items].sort((a, b) => {
    if (activeFilter === 'Price: Low to high') return a.price - b.price;
    if (activeFilter === 'Top rated') return b.rating - a.rating;
    if (activeFilter === 'Most popular') return (b.badge === 'popular' ? 1 : 0) - (a.badge === 'popular' ? 1 : 0);
    return 0;
  });

  return (
    <div className="page">
      <TopNav title={catMeta?.label || 'Services'} showBack showSearch />
      <div className="page-content fade-in">

        {/* Category hero */}
        <div className="cat-hero">
          <div className="cat-hero-icon">{catMeta?.icon}</div>
          <h2 className="cat-hero-title">{category.categoryName}</h2>
          <p className="cat-hero-sub">{category.tagline}</p>
          <div className="cat-hero-stats">
            <div className="cat-stat"><span>⭐</span> {category.stats.rating} avg rating</div>
            <div className="cat-stat"><span>✓</span> {category.stats.jobs} jobs done</div>
            <div className="cat-stat"><span>⚡</span> {category.stats.response} response</div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span onClick={() => navigate('/')}>Home</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">{category.categoryName}</span>
        </div>

        {/* Filters */}
        <div className="filter-row">
          {FILTERS.map(f => (
            <button key={f} className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        {/* Service list */}
        <div className="svc-list">
          {sortedItems.map(svc => (
            <div key={svc.id} className="svc-list-card"
              onClick={() => navigate(`/category/${categoryId}/${svc.id}`)}>
              <div className="svc-thumb">{svc.icon}</div>
              <div className="svc-info">
                <div className="svc-name-row">
                  <span className="svc-name">{svc.name}</span>
                  {svc.badge && <span className={`badge badge-${svc.badge}`}>{svc.badge}</span>}
                </div>
                <p className="svc-desc">{svc.desc}</p>
                <div className="svc-meta">
                  <span className="svc-price">₹{svc.price}</span>
                  {svc.originalPrice && (
                    <span className="svc-original">₹{svc.originalPrice}</span>
                  )}
                  <span className="svc-rating"><span className="stars">★</span> {svc.rating} ({svc.reviews.toLocaleString()})</span>
                  <span className="svc-duration">⏱ {svc.duration}</span>
                </div>
              </div>
              <div className="svc-arrow">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="section trust-strip">
          <div className="section-title" style={{marginBottom: 12}}>Why choose FixBuddy?</div>
          {[
            'Verified & background-checked professionals',
            '30-day service warranty on all repairs',
            'Transparent pricing — no hidden charges',
            'Same-day slots available',
          ].map((item, i) => (
            <div key={i} className="trust-item">
              <span className="trust-check">✅</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

      </div>
      <BottomNav />
    </div>
  );
}
