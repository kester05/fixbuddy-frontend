// src/hooks/useSocket.js  ←  Frontend project
// Real-time order tracking and notifications via Socket.IO

import { useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socketInstance = null;

const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io(SOCKET_URL, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
      autoConnect: false,
    });
  }
  return socketInstance;
};

// ── useSocket: base hook ────────────────────────────────────
export const useSocket = (userId, role = 'customer') => {
  const socket = useRef(getSocket());

  useEffect(() => {
    if (!userId) return;

    const s = socket.current;
    if (!s.connected) s.connect();

    s.emit('join', { userId, role });

    return () => {
      // Don't disconnect — keep connection alive across routes
    };
  }, [userId, role]);

  const emit = useCallback((event, data) => {
    socket.current.emit(event, data);
  }, []);

  const on = useCallback((event, handler) => {
    socket.current.on(event, handler);
    return () => socket.current.off(event, handler);
  }, []);

  return { socket: socket.current, emit, on };
};

// ── useOrderTracking: tracking page hook ───────────────────
export const useOrderTracking = (bookingId, callbacks = {}) => {
  const socket = useRef(getSocket());

  useEffect(() => {
    if (!bookingId) return;
    const s = socket.current;
    if (!s.connected) s.connect();

    // Join booking room
    s.emit('join_booking', { bookingId });

    // Employee location updates
    s.on('employee_location', ({ lat, lng, employeeId }) => {
      callbacks.onLocationUpdate?.({ lat, lng, employeeId });
    });

    // Status changes
    s.on('booking_status_changed', ({ status }) => {
      callbacks.onStatusChange?.(status);
    });

    // Chat messages
    s.on('new_message', (message) => {
      callbacks.onMessage?.(message);
    });

    return () => {
      s.off('employee_location');
      s.off('booking_status_changed');
      s.off('new_message');
    };
  }, [bookingId]);

  const sendMessage = useCallback((message, senderId, senderName) => {
    socket.current.emit('chat_message', {
      bookingId,
      senderId,
      senderName,
      message,
      timestamp: new Date(),
    });
  }, [bookingId]);

  return { sendMessage };
};

// ── useNotifications: live notification badge ───────────────
export const useNotifications = (userId, onNewNotification) => {
  const socket = useRef(getSocket());

  useEffect(() => {
    if (!userId) return;
    const s = socket.current;

    s.on('notification', (notif) => {
      onNewNotification?.(notif);
    });

    return () => s.off('notification');
  }, [userId, onNewNotification]);
};

// ── useEmployeeLocation: employee broadcasts position ───────
export const useEmployeeLocation = (bookingId, employeeId) => {
  const socket = useRef(getSocket());
  const watchId = useRef(null);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) return;

    watchId.current = navigator.geolocation.watchPosition(
      ({ coords }) => {
        socket.current.emit('location_update', {
          bookingId,
          employeeId,
          lat: coords.latitude,
          lng: coords.longitude,
        });
      },
      (err) => console.error('Geolocation error:', err),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
  }, [bookingId, employeeId]);

  const stopTracking = useCallback(() => {
    if (watchId.current) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
  }, []);

  useEffect(() => () => stopTracking(), []);

  return { startTracking, stopTracking };
};
