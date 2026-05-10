// src/pages/Booking/BookingPage.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import TopNav from '../../components/layout/TopNav';
import BottomNav from '../../components/layout/BottomNav';
import { ADDRESSES } from '../../utils/data';
import './BookingPage.css';

const DATES = [
  { day: 'Mon', date: 24 }, { day: 'Tue', date: 25 }, { day: 'Wed', date: 26 },
  { day: 'Thu', date: 27 }, { day: 'Fri', date: 28 }, { day: 'Sat', date: 29 },
];
const TIME_SLOTS = ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'];
const CONVENIENCE_FEE = 29;

export default function BookingPage() {
  const { categoryId, serviceId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { packageId, packageLabel, price, serviceName, icon } = location.state || {
    packageLabel: 'Standard', price: 299, serviceName: 'Service', icon: '🔧'
  };

  const [selectedDate, setSelectedDate] = useState(1);
  const [selectedTime, setSelectedTime] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [showAddressPicker, setShowAddressPicker] = useState(false);
  const [payMethod, setPayMethod] = useState('wallet');

  const discount = appliedCoupon ? Math.round(price * 0.4) : 0;
  const total = price - discount + CONVENIENCE_FEE;

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === 'FIRST40') {
      setAppliedCoupon('FIRST40');
      setShowCouponInput(false);
    } else {
      alert('Invalid coupon code');
    }
  };

  const handleConfirm = () => {
    navigate('/tracking/ORD001', {
      state: { serviceName, icon, total, professional: 'Rajan Kumar', date: `${DATES[selectedDate].day}, ${DATES[selectedDate].date} Mar`, time: TIME_SLOTS[selectedTime] }
    });
  };

  return (
    <div className="page">
      <TopNav title="Confirm booking" showBack />
      <div className="page-content fade-in">

        {/* Service summary card */}
        <div className="booking-service-card">
          <div className="booking-service-icon">{icon}</div>
          <div className="booking-service-info">
            <div className="booking-service-name">{serviceName}</div>
            <div className="booking-service-pkg">{packageLabel} package</div>
          </div>
          <div className="booking-service-price">₹{price}</div>
        </div>

        {/* Date picker */}
        <div className="booking-section">
          <div className="booking-section-title">Select date</div>
          <div className="date-row">
            {DATES.map((d, i) => (
              <div key={i} className={`date-chip ${selectedDate === i ? 'selected' : ''}`}
                onClick={() => setSelectedDate(i)}>
                <span className="date-day">{d.day}</span>
                <span className="date-num">{d.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div className="booking-section">
          <div className="booking-section-title">Select time</div>
          <div className="time-grid">
            {TIME_SLOTS.map((t, i) => (
              <div key={i} className={`time-chip ${selectedTime === i ? 'selected' : ''}`}
                onClick={() => setSelectedTime(i)}>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Address */}
        <div className="booking-section">
          <div className="booking-section-title">Service address</div>
          <div className="address-card" onClick={() => setShowAddressPicker(true)}>
            <span className="address-icon">{ADDRESSES[selectedAddress].icon}</span>
            <div className="address-info">
              <div className="address-type">{ADDRESSES[selectedAddress].type}</div>
              <div className="address-text">{ADDRESSES[selectedAddress].address}</div>
            </div>
            <span className="address-change">Change</span>
          </div>
        </div>

        {/* Coupon */}
        <div className="booking-section">
          {appliedCoupon ? (
            <div className="coupon-applied">
              <span>🎟️</span>
              <div className="coupon-applied-info">
                <div className="coupon-code">{appliedCoupon} applied</div>
                <div className="coupon-save">You save ₹{discount}!</div>
              </div>
              <button className="coupon-remove" onClick={() => setAppliedCoupon(null)}>Remove</button>
            </div>
          ) : showCouponInput ? (
            <div className="coupon-input-row">
              <input className="form-input" value={coupon} onChange={e => setCoupon(e.target.value)}
                placeholder="Enter promo code" style={{flex: 1}} />
              <button className="btn btn-primary btn-sm" onClick={handleApplyCoupon}>Apply</button>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowCouponInput(false)}>✕</button>
            </div>
          ) : (
            <div className="coupon-btn" onClick={() => setShowCouponInput(true)}>
              <span>🎟️</span>
              <span>Apply coupon / promo code</span>
              <span className="coupon-arrow">→</span>
            </div>
          )}
        </div>

        {/* Payment method */}
        <div className="booking-section">
          <div className="booking-section-title">Payment method</div>
          <div className="pay-methods">
            {[
              { id: 'wallet', label: 'Wallet', icon: '💳', sub: 'Balance: ₹1,240' },
              { id: 'upi',    label: 'UPI',    icon: '📲', sub: 'PhonePe / GPay' },
              { id: 'card',   label: 'Card',   icon: '💳', sub: 'Credit / Debit' },
              { id: 'cod',    label: 'Cash',   icon: '💵', sub: 'Pay on arrival' },
            ].map(m => (
              <div key={m.id} className={`pay-method ${payMethod === m.id ? 'selected' : ''}`}
                onClick={() => setPayMethod(m.id)}>
                <span className="pay-icon">{m.icon}</span>
                <div className="pay-info">
                  <div className="pay-label">{m.label}</div>
                  <div className="pay-sub">{m.sub}</div>
                </div>
                {payMethod === m.id && <span className="pay-check">✓</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Price summary */}
        <div className="booking-section price-summary">
          <div className="booking-section-title">Price summary</div>
          <div className="price-row"><span>Service charge</span><span>₹{price}</span></div>
          {discount > 0 && (
            <div className="price-row discount-row"><span>Discount ({appliedCoupon})</span><span>−₹{discount}</span></div>
          )}
          <div className="price-row"><span>Convenience fee</span><span>₹{CONVENIENCE_FEE}</span></div>
          <div className="price-divider" />
          <div className="price-row price-total"><span>Total</span><span>₹{total}</span></div>
        </div>

        <div style={{height: 20}} />
      </div>

      {/* Confirm CTA */}
      <div className="booking-cta">
        <button className="btn btn-primary btn-full" onClick={handleConfirm}>
          Confirm Booking · ₹{total}
        </button>
      </div>
      <BottomNav />

      {/* Address picker sheet */}
      {showAddressPicker && (
        <div className="overlay" onClick={() => setShowAddressPicker(false)}>
          <div className="bottom-sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div style={{fontSize: 15, fontWeight: 600, marginBottom: 16}}>Select address</div>
            {ADDRESSES.map((a, i) => (
              <div key={a.id} className={`addr-option ${selectedAddress === i ? 'selected' : ''}`}
                onClick={() => { setSelectedAddress(i); setShowAddressPicker(false); }}>
                <span className="addr-option-icon">{a.icon}</span>
                <div className="addr-option-info">
                  <div className="addr-option-type">{a.type}</div>
                  <div className="addr-option-text">{a.address}</div>
                </div>
                {selectedAddress === i && <span style={{color: 'var(--brand)'}}>✓</span>}
              </div>
            ))}
            <button className="btn btn-outline btn-full" style={{marginTop: 14}}>
              + Add new address
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
