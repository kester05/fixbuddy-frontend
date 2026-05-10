// src/pages/Wallet/WalletPage.jsx
import React, { useState } from 'react';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { TRANSACTIONS } from '../../utils/data';
import { useApp } from '../../context/AppContext';
import './WalletPage.css';

const PAY_METHODS = [
  { id: 'upi',    label: 'UPI',         icon: '📲', sub: 'PhonePe / GPay / BHIM' },
  { id: 'card',   label: 'Debit/Credit Card', icon: '💳', sub: 'Visa, Mastercard, RuPay' },
  { id: 'netbank',label: 'Net Banking',  icon: '🏦', sub: 'All major banks' },
];

const TOPUP_AMOUNTS = [100, 200, 500, 1000, 2000];

export default function WalletPage() {
  const { user, updateWallet } = useApp();
  const [showTopup, setShowTopup] = useState(false);
  const [topupAmount, setTopupAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('upi');

  const handleTopup = () => {
    const amt = customAmount ? parseInt(customAmount) : topupAmount;
    if (amt > 0) {
      updateWallet(amt);
      setShowTopup(false);
      setCustomAmount('');
    }
  };

  return (
    <div className="page">
      <TopNav title="My Wallet" />
      <div className="page-content fade-in">

        {/* Balance hero */}
        <div className="wallet-hero">
          <div className="wallet-hero-content">
            <div className="wallet-label">Available balance</div>
            <div className="wallet-balance">₹ {user.walletBalance.toLocaleString()}</div>
            <div className="wallet-actions">
              <button className="wallet-action-btn" onClick={() => setShowTopup(true)}>
                <span>+</span> Add money
              </button>
              <button className="wallet-action-btn">
                <span>↗</span> Pay for service
              </button>
              <button className="wallet-action-btn">
                <span>⇄</span> Transfer
              </button>
            </div>
          </div>
          <div className="wallet-hero-blob" />
        </div>

        {/* Payment methods */}
        <div className="section">
          <div className="section-header">
            <span className="section-title">Payment methods</span>
            <span className="see-all">Manage</span>
          </div>
          <div className="pay-method-grid">
            {[
              { id: 'upi',    icon: '📲', label: 'UPI',         active: true  },
              { id: 'card',   icon: '💳', label: 'Card',        active: false },
              { id: 'netbank',icon: '🏦', label: 'Net Banking',  active: false },
              { id: 'cod',    icon: '💵', label: 'Cash',         active: false },
            ].map(m => (
              <div key={m.id} className={`pay-tile ${m.active ? 'active' : ''}`}>
                <span className="pay-tile-icon">{m.icon}</span>
                <span className="pay-tile-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Refer & earn banner */}
        <div className="refer-banner">
          <div>
            <div className="refer-title">Refer & earn ₹100</div>
            <div className="refer-sub">Invite friends — get ₹100 per successful booking</div>
          </div>
          <button className="btn btn-primary btn-sm">Share link</button>
        </div>

        {/* Transactions */}
        <div className="section" style={{paddingBottom: 0}}>
          <div className="section-header">
            <span className="section-title">Transaction history</span>
            <span className="see-all">Filter</span>
          </div>
        </div>
        <div className="transactions-list">
          {TRANSACTIONS.map(t => (
            <div key={t.id} className="transaction-row">
              <div className={`txn-icon ${t.type}`}>{t.icon}</div>
              <div className="txn-info">
                <div className="txn-name">{t.name}</div>
                <div className="txn-date">{t.date}</div>
              </div>
              <div className={`txn-amount ${t.type}`}>
                {t.amount > 0 ? `+₹${t.amount}` : `−₹${Math.abs(t.amount)}`}
              </div>
            </div>
          ))}
        </div>

        <div style={{height: 20}} />
      </div>
      <BottomNav />

      {/* Top-up bottom sheet */}
      {showTopup && (
        <div className="overlay" onClick={() => setShowTopup(false)}>
          <div className="bottom-sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="sheet-title">Add money to wallet</div>

            <div className="topup-amounts">
              {TOPUP_AMOUNTS.map(amt => (
                <button key={amt}
                  className={`topup-chip ${topupAmount === amt && !customAmount ? 'selected' : ''}`}
                  onClick={() => { setTopupAmount(amt); setCustomAmount(''); }}>
                  ₹{amt}
                </button>
              ))}
            </div>

            <div className="form-group" style={{marginTop: 14}}>
              <div className="form-label">Or enter custom amount</div>
              <input className="form-input" type="number" placeholder="e.g. ₹750"
                value={customAmount} onChange={e => setCustomAmount(e.target.value)} />
            </div>

            <div className="form-group">
              <div className="form-label">Payment method</div>
              {PAY_METHODS.map(m => (
                <div key={m.id} className={`topup-method ${selectedMethod === m.id ? 'selected' : ''}`}
                  onClick={() => setSelectedMethod(m.id)}>
                  <span className="topup-method-icon">{m.icon}</span>
                  <div className="topup-method-info">
                    <div className="topup-method-label">{m.label}</div>
                    <div className="topup-method-sub">{m.sub}</div>
                  </div>
                  {selectedMethod === m.id && <span style={{color: 'var(--brand)'}}>✓</span>}
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-full" onClick={handleTopup}>
              Add ₹{customAmount || topupAmount} to wallet
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
