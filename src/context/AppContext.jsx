// src/context/AppContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Priya Kumar',
    email: 'priya.k@gmail.com',
    phone: '+91 9876543210',
    initials: 'PK',
    walletBalance: 1240,
    isLoggedIn: true,
    isEmployee: false,
  });

  const [cart, setCart] = useState(null); // { serviceId, categoryId, packageId, date, time, addressId }
  const [notifications, setNotifications] = useState(3);

  const updateWallet = (amount) => {
    setUser(u => ({ ...u, walletBalance: u.walletBalance + amount }));
  };

  const login = (data) => setUser({ ...data, isLoggedIn: true });
  const logout = () => setUser(u => ({ ...u, isLoggedIn: false }));

  return (
    <AppContext.Provider value={{ user, setUser, cart, setCart, notifications, updateWallet, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
