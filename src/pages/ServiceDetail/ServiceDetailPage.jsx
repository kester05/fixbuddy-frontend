// src/pages/ServiceDetail/ServiceDetailPage.jsx
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { SERVICES, getServiceDetail, CATEGORIES } from '../../utils/data';
import './ServiceDetailPage.css';

export default function ServiceDetailPage() {
  const { categoryId, serviceId } = useParams();
  const navigate = useNavigate();
  const [selectedPkg, setSelectedPkg] = useState(0);
  const [wishlist, setWishlist] = useState(false);

  const detail = getServiceDetail(serviceId, categoryId);
  const catMeta = CATEGORIES.find(c => c.id === categoryId);
  const categoryData = SERVICES[categoryId];

  if (!detail) return <div className="page"><div style={{padding: 40, textAlign: 'center'}}>Service not found</div></div>;

  const pkg = detail.packages[selectedPkg];

  const handleBook = () => {
    navigate(`/booking/${categoryId}/${serviceId}`, {
      state: { packageId: pkg.id, packageLabel: pkg.label, price: pkg.price, serviceName: detail.name, icon: detail.icon }
    });
  };

  const reviewsList = detail.reviewsList || detail.reviews;

  return (
    <div className="page">
      <TopNav title={detail.name} showBack />
      <div className="page-content fade-in">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span onClick={() => navigate('/')}>Home</span>
          <span className="bc-sep">›</span>
          <span onClick={() => navigate(`/category/${categoryId}`)}>{catMeta?.label || categoryData?.categoryName}</span>
          <span className="bc-sep">›</span>
          <span className="bc-active">{detail.name}</span>
        </div>

        {/* Image / icon hero */}
        <div className="detail-hero">
          <div className="detail-hero-icon">{detail.icon}</div>
          <button className="wishlist-btn" onClick={() => setWishlist(!wishlist)}>
            {wishlist ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="detail-body">
          {/* Title + rating */}
          <div className="detail-title-row">
            <div>
              <h2 className="detail-title">{detail.name}</h2>
              <div className="detail-rating">
                <span className="stars">{'★'.repeat(Math.round(detail.rating))}</span>
                <span className="rating-val">{detail.rating}</span>
                <span className="rating-count">· {typeof detail.reviews === 'number' ? detail.reviews.toLocaleString() : detail.reviews} reviews</span>
              </div>
            </div>
            <span className="badge badge-popular">Most booked</span>
          </div>

          {/* Package selector */}
          <div className="detail-section">
            <div className="detail-section-title">Select type / package</div>
            <div className="pkg-grid">
              {detail.packages.map((p, i) => (
                <div key={p.id} className={`pkg-card ${selectedPkg === i ? 'selected' : ''}`}
                  onClick={() => setSelectedPkg(i)}>
                  <div className="pkg-label">{p.label}</div>
                  <div className="pkg-sub">{p.subLabel}</div>
                  <div className="pkg-price">₹{p.price}</div>
                </div>
              ))}
            </div>
          </div>

          {/* What's included */}
          <div className="detail-section">
            <div className="detail-section-title">What's included</div>
            <div className="includes-list">
              {detail.includes.map((item, i) => (
                <div key={i} className="include-row">
                  <span className="include-check">✅</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="detail-section">
            <div className="detail-section-title-row">
              <span className="detail-section-title">Customer reviews</span>
              <span className="see-all">See all</span>
            </div>
            <div className="reviews-list">
              {(Array.isArray(reviewsList) ? reviewsList : []).map((r, i) => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <div className="avatar" style={{width: 32, height: 32, fontSize: 12}}>{r.initials}</div>
                    <div className="review-meta">
                      <div className="review-name">{r.name}</div>
                      <div className="review-rating">
                        <span className="stars">{'★'.repeat(r.rating)}</span>
                        <span className="review-time">{r.time}</span>
                      </div>
                    </div>
                  </div>
                  <p className="review-text">{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Similar services */}
          {categoryData && (
            <div className="detail-section" style={{paddingBottom: 20}}>
              <div className="detail-section-title">Similar services</div>
              <div className="similar-list">
                {categoryData.items.filter(s => s.id !== serviceId).slice(0, 3).map(s => (
                  <div key={s.id} className="similar-card" onClick={() => navigate(`/category/${categoryId}/${s.id}`)}>
                    <span className="similar-icon">{s.icon}</span>
                    <div className="similar-info">
                      <div className="similar-name">{s.name}</div>
                      <div className="similar-price">From ₹{s.price}</div>
                    </div>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{color: 'var(--text-hint)'}}>
                      <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="detail-cta">
        <div className="detail-cta-price">
          <span className="cta-label">Starting at</span>
          <span className="cta-price">₹{pkg.price}</span>
        </div>
        <button className="btn btn-primary" style={{flex: 1}} onClick={handleBook}>
          Book now →
        </button>
      </div>
      <BottomNav />
    </div>
  );
}
