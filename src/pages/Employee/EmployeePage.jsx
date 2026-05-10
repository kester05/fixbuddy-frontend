// src/pages/Employee/EmployeePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import { EMPLOYEE_STATS, EMPLOYEE_JOBS } from '../../utils/data';
import './EmployeePage.css';

// Simple mini bar chart using divs
function MiniChart({ data }) {
  const max = Math.max(...data);
  return (
    <div className="mini-chart">
      {data.map((v, i) => (
        <div key={i} className="mini-bar-wrap">
          <div className="mini-bar" style={{ height: `${(v / max) * 100}%` }} />
        </div>
      ))}
    </div>
  );
}

const EARNINGS_DATA = [4200, 5800, 6100, 5400, 7200, 6900, 8420];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function EmployeePage() {
  const navigate = useNavigate();
  const [online, setOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="page emp-page">
      {/* Custom employee nav */}
      <div className="emp-nav">
        <div>
          <div className="emp-greeting">Good morning 👋</div>
          <div className="emp-name">Rajan Kumar</div>
        </div>
        <div className="emp-nav-right">
          <button className="icon-btn" style={{position:'relative'}}>
            🔔
            <span className="notif-badge" style={{position:'absolute',top:'-2px',right:'-2px'}}>2</span>
          </button>
          <button
            className={`online-toggle ${online ? 'online' : 'offline'}`}
            onClick={() => setOnline(o => !o)}>
            <span className="online-dot" />
            {online ? 'Online' : 'Offline'}
          </button>
        </div>
      </div>

      <div className="page-content fade-in" style={{paddingTop: 'var(--nav-height)'}}>

        {/* Tabs */}
        <div className="emp-tabs">
          {['dashboard', 'jobs', 'earnings', 'profile'].map(t => (
            <button key={t} className={`emp-tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Dashboard tab */}
        {activeTab === 'dashboard' && (
          <>
            {/* Stat cards */}
            <div className="emp-stats-grid">
              {[
                { val: `₹${EMPLOYEE_STATS.earnings.toLocaleString()}`, label: 'This month', pct: 72 },
                { val: EMPLOYEE_STATS.jobs,                             label: 'Jobs done',   pct: 85 },
                { val: `${EMPLOYEE_STATS.rating} ★`,                   label: 'Avg rating',  pct: 98 },
                { val: `${EMPLOYEE_STATS.acceptance}%`,                 label: 'Acceptance',  pct: 94 },
              ].map((s, i) => (
                <div key={i} className="emp-stat-card">
                  <div className="emp-stat-val">{s.val}</div>
                  <div className="emp-stat-label">{s.label}</div>
                  <div className="emp-stat-bar">
                    <div className="emp-stat-bar-fill" style={{width: `${s.pct}%`}} />
                  </div>
                </div>
              ))}
            </div>

            {/* Current job */}
            <div className="section">
              <div className="section-title" style={{marginBottom: 12}}>Current assignment</div>
              <div className="current-job-card">
                <div className="current-job-header">
                  <div>
                    <div className="current-job-name">Home Deep Clean</div>
                    <div className="current-job-customer">Priya Kumar · Anna Nagar</div>
                    <div className="current-job-time">Tue, 25 Mar · 8:00 AM · ~2 hrs</div>
                  </div>
                  <span className="status status-progress">En route</span>
                </div>
                <div className="current-job-actions">
                  <button className="btn btn-ghost btn-sm" style={{flex:1}}>📞 Call customer</button>
                  <button className="btn btn-primary btn-sm" style={{flex:1}}>🗺 Navigate</button>
                </div>
              </div>
            </div>

            {/* Earnings chart */}
            <div className="section">
              <div className="section-header">
                <span className="section-title">Weekly earnings</span>
                <span className="see-all">This week</span>
              </div>
              <div className="earnings-chart-card">
                <div className="earnings-total">₹{EMPLOYEE_STATS.earnings.toLocaleString()}</div>
                <div className="earnings-sub">Total this month</div>
                <MiniChart data={EARNINGS_DATA} />
                <div className="chart-days">
                  {DAYS.map(d => <span key={d} className="chart-day">{d}</span>)}
                </div>
              </div>
            </div>

            {/* Recent jobs */}
            <div className="section">
              <div className="section-header">
                <span className="section-title">Recent jobs</span>
                <span className="see-all" onClick={() => setActiveTab('jobs')}>See all</span>
              </div>
              {EMPLOYEE_JOBS.map(j => (
                <div key={j.id} className="emp-job-card">
                  <div className="emp-job-header">
                    <div>
                      <div className="emp-job-name">{j.service} · {j.customer}</div>
                      <div className="emp-job-date">{j.date} · ₹{j.earned} earned</div>
                    </div>
                    <span className="status status-completed">Done</span>
                  </div>
                  <div className="emp-job-review">
                    <span className="stars">{'★'.repeat(j.rating)}</span>
                    <span className="emp-job-review-text">"{j.review}"</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Jobs tab */}
        {activeTab === 'jobs' && (
          <div className="section slide-up">
            <div className="section-title" style={{marginBottom: 16}}>All jobs</div>
            {EMPLOYEE_JOBS.map(j => (
              <div key={j.id} className="emp-job-card">
                <div className="emp-job-header">
                  <div>
                    <div className="emp-job-name">{j.service} · {j.customer}</div>
                    <div className="emp-job-date">{j.date} · ₹{j.earned} earned</div>
                  </div>
                  <span className="status status-completed">Done</span>
                </div>
                <div className="emp-job-review">
                  <span className="stars">{'★'.repeat(j.rating)}</span>
                  <span className="emp-job-review-text">"{j.review}"</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Earnings tab */}
        {activeTab === 'earnings' && (
          <div className="section slide-up">
            <div className="section-title" style={{marginBottom: 16}}>Earnings overview</div>
            <div className="earnings-chart-card">
              <div className="earnings-total">₹{EMPLOYEE_STATS.earnings.toLocaleString()}</div>
              <div className="earnings-sub">Total this month</div>
              <MiniChart data={EARNINGS_DATA} />
              <div className="chart-days">{DAYS.map(d => <span key={d} className="chart-day">{d}</span>)}</div>
            </div>
            <div style={{marginTop: 16}}>
              {EMPLOYEE_JOBS.map(j => (
                <div key={j.id} className="emp-job-card">
                  <div className="emp-job-header">
                    <div>
                      <div className="emp-job-name">{j.service}</div>
                      <div className="emp-job-date">{j.date} · {j.customer}</div>
                    </div>
                    <span style={{fontWeight: 700, color: 'var(--success)'}}>+₹{j.earned}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Employee profile tab */}
        {activeTab === 'profile' && (
          <div className="section slide-up">
            <div className="emp-profile-card">
              <div className="emp-avatar">👷</div>
              <div className="emp-profile-name">Rajan Kumar</div>
              <div className="emp-profile-role">Home Cleaning Specialist</div>
              <div className="emp-profile-stats">
                <div className="ep-stat"><div className="ep-val">34</div><div className="ep-label">Jobs</div></div>
                <div className="ep-stat"><div className="ep-val">4.9★</div><div className="ep-label">Rating</div></div>
                <div className="ep-stat"><div className="ep-val">94%</div><div className="ep-label">Accept</div></div>
              </div>
            </div>
            {[
              { icon: '🪪', label: 'ID & documents',   sub: 'Verified ✓' },
              { icon: '📍', label: 'Service areas',     sub: 'Anna Nagar, T Nagar, Vadapalani' },
              { icon: '🛠️', label: 'Service categories', sub: 'Home cleaning, Deep clean' },
              { icon: '🏦', label: 'Bank account',      sub: 'HDFC •••• 4521' },
              { icon: '📞', label: 'Contact',           sub: '+91 9876500001' },
            ].map((m, i) => (
              <div key={i} className="emp-menu-row">
                <div className="emp-menu-icon">{m.icon}</div>
                <div className="emp-menu-info">
                  <div className="emp-menu-label">{m.label}</div>
                  <div className="emp-menu-sub">{m.sub}</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{color:'var(--text-hint)'}}>
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
            ))}
          </div>
        )}

        <div style={{height: 32}} />
      </div>

      {/* Employee bottom nav */}
      <div className="bottom-nav">
        {[
          { label: 'Dashboard', icon: '🏠', tab: 'dashboard' },
          { label: 'Jobs',      icon: '📋', tab: 'jobs' },
          { label: 'Earnings',  icon: '💰', tab: 'earnings' },
          { label: 'Profile',   icon: '👤', tab: 'profile' },
        ].map(item => (
          <button key={item.tab}
            className={`bn-item ${activeTab === item.tab ? 'active' : ''}`}
            onClick={() => setActiveTab(item.tab)}>
            <span className="bn-icon">{item.icon}</span>
            <span className="bn-label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
