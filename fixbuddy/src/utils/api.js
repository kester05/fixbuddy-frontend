// src/utils/api.js  ←  Add this file to the FRONTEND project
// Replace all mock data imports with these API calls

import axios from 'axios';

// ── Axios instance ────────────────────────────────────────────
const API = axios.create({
  baseURL:          process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials:  true,
  timeout:          15000,
});

// ── Request interceptor: attach JWT ──────────────────────────
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('fixbuddy_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Response interceptor: handle 401 ─────────────────────────
API.interceptors.response.use(
  (res) => res.data,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refresh = localStorage.getItem('fixbuddy_refresh');
        if (refresh) {
          const { token } = await API.post('/auth/refresh', { refreshToken: refresh });
          localStorage.setItem('fixbuddy_token', token);
          original.headers.Authorization = `Bearer ${token}`;
          return API(original);
        }
      } catch {
        localStorage.removeItem('fixbuddy_token');
        localStorage.removeItem('fixbuddy_refresh');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error.response?.data || error);
  }
);

// ════════════════════════════════════════════
//  AUTH
// ════════════════════════════════════════════
export const authAPI = {
  register:      (data)         => API.post('/auth/register', data),
  sendOtp:       (data)         => API.post('/auth/send-otp', data),
  verifyOtp:     (data)         => API.post('/auth/verify-otp', data),
  login:         (data)         => API.post('/auth/login', data),
  loginWithOtp:  (data)         => API.post('/auth/login-otp', data),
  getMe:         ()             => API.get('/auth/me'),
  refreshToken:  (token)        => API.post('/auth/refresh', { refreshToken: token }),
  forgotPassword:(email)        => API.post('/auth/forgot-password', { email }),
  resetPassword: (token, pass)  => API.put(`/auth/reset-password/${token}`, { password: pass }),
  logout:        ()             => API.get('/auth/logout'),
};

// ════════════════════════════════════════════
//  CATEGORIES & SERVICES
// ════════════════════════════════════════════
export const serviceAPI = {
  getCategories:    ()                         => API.get('/categories'),
  getCategoryBySlug:(slug)                     => API.get(`/categories/${slug}`),
  getServicesByCategory: (categorySlug, params)=> API.get(`/categories/${categorySlug}/services`, { params }),
  getServiceDetail: (categorySlug, serviceSlug)=> API.get(`/categories/${categorySlug}/services/${serviceSlug}`),
  getFeatured:      ()                         => API.get('/services/featured'),
  search:           (q)                        => API.get('/services/search', { params: { q } }),
};

// ════════════════════════════════════════════
//  BOOKINGS
// ════════════════════════════════════════════
export const bookingAPI = {
  create:       (data)   => API.post('/bookings', data),
  getMyBookings:(params) => API.get('/bookings/me', { params }),
  getById:      (id)     => API.get(`/bookings/${id}`),
  cancel:       (id, reason) => API.patch(`/bookings/${id}/cancel`, { reason }),
  addReview:    (id, data)   => API.post(`/bookings/${id}/review`, data),
  updateStatus: (id, data)   => API.patch(`/bookings/${id}/status`, data),
};

// ════════════════════════════════════════════
//  WALLET
// ════════════════════════════════════════════
export const walletAPI = {
  getWallet:         ()      => API.get('/wallet'),
  getTransactions:   (params)=> API.get('/wallet/transactions', { params }),
  createTopupOrder:  (amount)=> API.post('/wallet/topup/order', { amount }),
  verifyTopup:       (data)  => API.post('/wallet/topup/verify', data),
};

// ════════════════════════════════════════════
//  COUPONS
// ════════════════════════════════════════════
export const couponAPI = {
  validate: (code, amount, serviceId) =>
    API.post('/coupons/validate', { code, amount, serviceId }),
  getActive: () => API.get('/coupons'),
};

// ════════════════════════════════════════════
//  PROFILE
// ════════════════════════════════════════════
export const profileAPI = {
  get:            ()          => API.get('/profile'),
  update:         (data)      => API.put('/profile', data),
  updatePassword: (data)      => API.put('/profile/password', data),
  uploadAvatar:   (formData)  => API.post('/profile/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getAddresses:   ()          => API.get('/profile/addresses'),
  addAddress:     (data)      => API.post('/profile/addresses', data),
  updateAddress:  (id, data)  => API.put(`/profile/addresses/${id}`, data),
  deleteAddress:  (id)        => API.delete(`/profile/addresses/${id}`),
};

// ════════════════════════════════════════════
//  NOTIFICATIONS
// ════════════════════════════════════════════
export const notificationAPI = {
  getAll:  (params) => API.get('/profile/notifications', { params }),
  markRead:(ids)    => API.patch('/profile/notifications/read', { ids }),
};

// ════════════════════════════════════════════
//  EMPLOYEE
// ════════════════════════════════════════════
export const employeeAPI = {
  register:         (data)   => API.post('/employee/register', data),
  getDashboard:     ()       => API.get('/employee/dashboard'),
  getJobs:          (params) => API.get('/employee/jobs', { params }),
  getEarnings:      (period) => API.get('/employee/earnings', { params: { period } }),
  toggleStatus:     (data)   => API.patch('/employee/status', data),
  updateProfile:    (data)   => API.put('/employee/profile', data),
  uploadDocument:   (formData) => API.post('/employee/documents', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

// ════════════════════════════════════════════
//  ADMIN
// ════════════════════════════════════════════
export const adminAPI = {
  getDashboard:     ()              => API.get('/admin/dashboard'),
  getUsers:         (params)        => API.get('/admin/users', { params }),
  getBookings:      (params)        => API.get('/admin/bookings', { params }),
  getEmployees:     (params)        => API.get('/admin/employees', { params }),
  verifyEmployee:   (id, isVerified)=> API.patch(`/admin/employees/${id}/verify`, { isVerified }),
  createCoupon:     (data)          => API.post('/admin/coupons', data),
  updateCoupon:     (id, data)      => API.put(`/admin/coupons/${id}`, data),
  deleteCoupon:     (id)            => API.delete(`/admin/coupons/${id}`),
  createCategory:   (data)          => API.post('/admin/categories', data),
  updateCategory:   (id, data)      => API.put(`/admin/categories/${id}`, data),
  createService:    (data)          => API.post('/admin/services', data),
  updateService:    (id, data)      => API.put(`/admin/services/${id}`, data),
};

export default API;
