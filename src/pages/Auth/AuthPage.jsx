// src/pages/Auth/AuthPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './AuthPage.css';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [tab, setTab] = useState('login'); // login | register | forgot
  const [otpSent, setOtpSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleLogin = () => {
    login({ name: 'Priya Kumar', email: form.email || 'priya.k@gmail.com', phone: form.phone || '+91 9876543210', initials: 'PK', walletBalance: 1240, isLoggedIn: true, isEmployee: false });
    navigate('/');
  };

  const handleRegister = () => {
    if (!otpSent) { setOtpSent(true); return; }
    const initials = form.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
    login({ name: form.name, email: form.email, phone: form.phone, initials, walletBalance: 0, isLoggedIn: true, isEmployee: false });
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo">Fix<span>Buddy</span></div>
        <p className="auth-tagline">Your home, taken care of.</p>
      </div>

      {/* Tabs */}
      <div className="auth-tabs">
        <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setOtpSent(false); }}>Login</button>
        <button className={`auth-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setOtpSent(false); }}>Register</button>
      </div>

      {/* Login form */}
      {tab === 'login' && (
        <div className="auth-form fade-in">
          <div className="form-group">
            <label className="form-label">Phone / Email</label>
            <input className="form-input" placeholder="+91 9876543210" value={form.phone} onChange={e => set('phone', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Enter your password" value={form.password} onChange={e => set('password', e.target.value)} />
          </div>
          <div className="auth-forgot" onClick={() => setTab('forgot')}>Forgot password?</div>
          <button className="btn btn-primary btn-full" style={{marginTop: 8}} onClick={handleLogin}>
            Login with OTP
          </button>
        </div>
      )}

      {/* Register form */}
      {tab === 'register' && !otpSent && (
        <div className="auth-form fade-in">
          <div className="form-group">
            <label className="form-label">Full name</label>
            <input className="form-input" placeholder="Your full name" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone number</label>
            <input className="form-input" placeholder="+91 9876543210" value={form.phone} onChange={e => set('phone', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Create password</label>
            <input className="form-input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => set('password', e.target.value)} />
          </div>
          <button className="btn btn-primary btn-full" style={{marginTop: 8}} onClick={handleRegister}>
            Register & Get OTP
          </button>
        </div>
      )}

      {/* OTP verification */}
      {tab === 'register' && otpSent && (
        <div className="auth-form fade-in">
          <div className="otp-hint">We sent a 6-digit OTP to <strong>{form.phone}</strong></div>
          <div className="otp-inputs">
            {[0,1,2,3,4,5].map(i => (
              <input key={i} className="otp-input" maxLength={1} type="tel" />
            ))}
          </div>
          <button className="btn btn-primary btn-full" style={{marginTop: 20}} onClick={handleRegister}>
            Verify & Continue
          </button>
          <div className="auth-resend">Didn't receive? <span onClick={() => {}}>Resend OTP</span></div>
        </div>
      )}

      {/* Forgot password */}
      {tab === 'forgot' && (
        <div className="auth-form fade-in">
          <p className="auth-forgot-text">Enter your registered phone or email and we'll send a reset link.</p>
          <div className="form-group">
            <label className="form-label">Phone / Email</label>
            <input className="form-input" placeholder="+91 9876543210 or email" />
          </div>
          <button className="btn btn-primary btn-full" onClick={() => setTab('login')}>
            Send reset link
          </button>
          <button className="btn btn-ghost btn-full" style={{marginTop: 8}} onClick={() => setTab('login')}>
            Back to login
          </button>
        </div>
      )}

      {/* Divider + social */}
      {(tab === 'login' || (tab === 'register' && !otpSent)) && (
        <>
          <div className="divider">or continue with</div>
          <div className="social-btns">
            <button className="social-btn" onClick={handleLogin}>
              <span>G</span> Google
            </button>
            <button className="social-btn" onClick={handleLogin}>
              <span>📘</span> Facebook
            </button>
          </div>
        </>
      )}

      {/* Become a pro CTA */}
      <div className="auth-pro-cta" onClick={() => navigate('/employee')}>
        <div className="auth-pro-text">
          <div className="auth-pro-title">Want to earn with us?</div>
          <div className="auth-pro-sub">Register as a service professional</div>
        </div>
        <span className="auth-pro-arrow">→</span>
      </div>
    </div>
  );
}
