// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import Home              from './pages/Home/Home';
import AuthPage          from './pages/Auth/AuthPage';
import CategoryPage      from './pages/Category/CategoryPage';
import ServiceDetailPage from './pages/ServiceDetail/ServiceDetailPage';
import BookingPage       from './pages/Booking/BookingPage';
import TrackingPage      from './pages/Tracking/TrackingPage';
import WalletPage        from './pages/Wallet/WalletPage';
import ProfilePage       from './pages/Profile/ProfilePage';
import EmployeePage      from './pages/Employee/EmployeePage';

/* ── Sidebar nav — shown only on 1024px+ via CSS ── */
const SIDEBAR_ITEMS = [
  { path: '/',        label: 'Home',     icon: '🏠' },
  { path: '/bookings',label: 'Bookings', icon: '📋' },
  { path: '/wallet',  label: 'Wallet',   icon: '💳' },
  { path: '/profile', label: 'Profile',  icon: '👤' },
];

function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <aside className="sidebar">
      {SIDEBAR_ITEMS.map(item => {
        const active = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
        return (
          <div key={item.path} className={`sidebar-item ${active ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span style={{fontSize: 20}}>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        );
      })}
    </aside>
  );
}

function AppLayout() {
  const { pathname } = useLocation();
  const isAuth = pathname === '/login';
  const isEmployee = pathname.startsWith('/employee');

  if (isAuth || isEmployee) {
    return (
      <Routes>
        <Route path="/login"    element={<AuthPage />} />
        <Route path="/employee" element={<EmployeePage />} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app-shell">
      {/* Top nav — spans full width always */}
      <header>
        {/* rendered by each page via <TopNav> */}
      </header>

      {/* Sidebar — CSS hides it below 1024px */}
      <Sidebar />

      {/* Main content routes */}
      <Routes>
        <Route path="/"                                    element={<Home />} />
        <Route path="/category/:categoryId"                element={<CategoryPage />} />
        <Route path="/category/:categoryId/:serviceId"     element={<ServiceDetailPage />} />
        <Route path="/booking/:categoryId/:serviceId"      element={<BookingPage />} />
        <Route path="/tracking/:orderId"                   element={<TrackingPage />} />
        <Route path="/wallet"                              element={<WalletPage />} />
        <Route path="/profile"                             element={<ProfilePage />} />
        <Route path="/bookings"                            element={<ProfilePage />} />
        <Route path="*"                                    element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
