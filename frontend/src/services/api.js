// Centralized API helpers so UI stays free of business logic.
import io from 'socket.io-client';

// ⚠️ IMPORTANT: Use YOUR IP address 192.168.31.171
const API_BASE = 'http://192.168.31.171:4000/api';

// Helper to handle fetch with JSON parsing and basic error handling.
const request = async (path, method = 'GET', token, body) => {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const login = (username, password) =>
  request('/auth/login', 'POST', null, { username, password });

export const getProfile = (token) => request('/auth/me', 'GET', token);

export const getCurrentPrice = (token) => request('/prices/current', 'GET', token);

export const updatePrice = (token, buy_price, sell_price) =>
  request('/prices', 'POST', token, { buy_price, sell_price });

export const getReport = (token, period) => request(`/reports?period=${period}`, 'GET', token);

// Price socket for live updates.
export const connectPriceSocket = (token, onPrice) => {
  const socket = io(API_BASE.replace('/api', ''), {
    extraHeaders: token ? { Authorization: `Bearer ${token}` } : {},
  });
  socket.on('price:update', (payload) => {
    onPrice?.(payload);
  });
  return socket;
};