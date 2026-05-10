// src/pages/Tracking/TrackingPage.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import './TrackingPage.css';

const STEPS = [
  { label: 'Booking confirmed',     sub: 'Mar 23 · 7:42 AM',         done: true  },
  { label: 'Professional assigned', sub: 'Rajan Kumar is on the way', done: true  },
  { label: 'En route to your location', sub: '~12 mins away',         active: true },
  { label: 'Service in progress',   sub: 'Will begin on arrival',     done: false },
  { label: 'Completed',             sub: 'Rate your experience',       done: false },
];

export default function TrackingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { serviceName, icon, total, professional, date, time } = location.state || {
    serviceName: 'Home Deep Clean', icon: '🏠', total: 268, professional: 'Rajan Kumar',
    date: 'Tue, 25 Mar', time: '8:00 AM'
  };
  const [showChat, setShowChat] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(0);

  return (
    <div className="page">
      <TopNav title="Track order" showBack />
      <div className="page-content fade-in">

        {/* Map placeholder */}
        <div className="track-map">
          <div className="map-pin-dest">📍</div>
          <div className="map-pin-pro">🚗</div>
          <div className="map-label">Live tracking · Google Maps</div>
          <div className="map-pulse" />
        </div>

        {/* Professional card */}
        <div className="pro-card">
          <div className="pro-avatar">👷</div>
          <div className="pro-info">
            <div className="pro-name">{professional}</div>
            <div className="pro-title">
              {serviceName} specialist ·
              <span className="stars"> ★</span> 4.9
            </div>
          </div>
          <div className="pro-actions">
            <button className="icon-btn" onClick={() => alert(`Calling ${professional}...`)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 2.5C3 2.5 5 4 5.5 6C6 8 4 9 5 11C6 13 10 14 12 13C14 12 13.5 10 13.5 10L11.5 9.5L10.5 11C10.5 11 8 10 7 8.5C6 7 7 5.5 7 5.5L5.5 3.5L3 2.5Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button className="icon-btn" onClick={() => setShowChat(true)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 3C2 2.45 2.45 2 3 2H13C13.55 2 14 2.45 14 3V10C14 10.55 13.55 11 13 11H5L2 14V3Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ETA card */}
        <div className="eta-card">
          <div className="eta-left">
            <div className="eta-label">Estimated arrival</div>
            <div className="eta-time">~12 mins</div>
          </div>
          <div className="eta-right">
            <div className="eta-booking-label">Booked for</div>
            <div className="eta-booking-val">{date} · {time}</div>
          </div>
        </div>

        {/* Status steps */}
        <div className="track-steps">
          <div className="steps-title">Order status</div>
          {STEPS.map((step, i) => (
            <div key={i} className="step-row">
              <div className="step-line-col">
                <div className={`step-dot ${step.done ? 'done' : step.active ? 'active' : 'pending'}`}>
                  {step.done ? '✓' : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`step-connector ${step.done ? 'done' : ''}`} />
                )}
              </div>
              <div className="step-content">
                <div className={`step-label ${!step.done && !step.active ? 'muted' : ''} ${step.active ? 'active-label' : ''}`}>
                  {step.label}
                </div>
                {step.sub && <div className="step-sub">{step.sub}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="section order-summary-card">
          <div className="order-row"><span className="order-label">Service</span><span className="order-val">{icon} {serviceName}</span></div>
          <div className="order-row"><span className="order-label">Amount paid</span><span className="order-val" style={{color: 'var(--brand)'}}>₹{total}</span></div>
          <div className="order-row"><span className="order-label">Order ID</span><span className="order-val">#ORD001</span></div>
        </div>

        <div style={{height: 20}} />
      </div>
      <BottomNav />

      {/* Chat sheet */}
      {showChat && (
        <div className="overlay" onClick={() => setShowChat(false)}>
          <div className="bottom-sheet" onClick={e => e.stopPropagation()} style={{height: '60vh', display: 'flex', flexDirection: 'column'}}>
            <div className="sheet-handle" />
            <div style={{fontSize: 15, fontWeight: 600, marginBottom: 14}}>Chat with {professional}</div>
            <div style={{flex: 1, background: 'var(--surface2)', borderRadius: 'var(--radius-md)', padding: 14, overflowY: 'auto'}}>
              <div style={{display: 'flex', justifyContent: 'flex-start', marginBottom: 10}}>
                <div style={{background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px 12px 12px 2px', padding: '8px 12px', maxWidth: '75%', fontSize: 13}}>
                  Hi! I'm on my way. Will reach in about 12 minutes. 🙏
                </div>
              </div>
              <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                <div style={{background: 'var(--brand)', borderRadius: '12px 12px 2px 12px', padding: '8px 12px', maxWidth: '75%', fontSize: 13, color: '#fff'}}>
                  Great! I'll keep the gate open.
                </div>
              </div>
            </div>
            <div style={{display: 'flex', gap: 8, marginTop: 12}}>
              <input className="form-input" placeholder="Type a message..." style={{flex: 1}} />
              <button className="btn btn-primary btn-sm">Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
