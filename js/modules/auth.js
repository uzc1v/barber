/**
 * Authentication & session management (demo mode)
 * In production, replace with Supabase Auth calls.
 */

import CONFIG from './config.js';
import {
  getUsers,
  saveUsers,
  getSession,
  setSession,
  getBarbers,
  saveBarbers,
} from './storage.js';

/** Resolve path relative to current page (works from / and /admin/ /barber/) */
export function appUrl(path) {
  const clean = String(path || '').replace(/^\//, '');
  const inSubdir = /\/(admin|barber)(\/|$)/.test(window.location.pathname);
  return (inSubdir ? '../' : './') + clean;
}

export function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  const users = getUsers();
  return users.find(u => u.id === session.userId) || null;
}

export function isLoggedIn() {
  return !!getCurrentUser();
}

export function hasRole(role) {
  const user = getCurrentUser();
  return user && user.role === role;
}

export function requireAuth(roles = []) {
  const user = getCurrentUser();
  if (!user) {
    const redirect = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = appUrl('login.html') + '?redirect=' + redirect;
    return null;
  }
  if (roles.length && !roles.includes(user.role)) {
    window.location.href = appUrl('index.html');
    return null;
  }
  return user;
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) {
    return { success: false, error: 'Email yoki parol noto\'g\'ri' };
  }
  setSession({
    userId: user.id,
    role: user.role,
    loginAt: new Date().toISOString(),
  });
  return { success: true, user };
}

export function register({ name, email, phone, password, role = 'customer' }) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
  }
  if (!['customer', 'barber'].includes(role)) {
    return { success: false, error: 'Noto\'g\'ri rol' };
  }

  const id = role + '-' + Date.now();
  const newUser = {
    id,
    email: email.toLowerCase(),
    password, // demo only
    role,
    name,
    phone,
    avatar: null,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);

  if (role === 'barber') {
    const barbers = getBarbers();
    barbers.push({
      id,
      userId: id,
      name,
      specialty: '',
      bio: '',
      city: '',
      address: '',
      experience: 0,
      rating: 0,
      reviewCount: 0,
      verified: false,
      status: 'pending',
      priceFrom: 0,
      avatar: null,
      cover: null,
      portfolio: [],
      workingHours: {
        mon: { open: '09:00', close: '18:00' },
        tue: { open: '09:00', close: '18:00' },
        wed: { open: '09:00', close: '18:00' },
        thu: { open: '09:00', close: '18:00' },
        fri: { open: '09:00', close: '18:00' },
        sat: null,
        sun: null,
      },
      services: [],
    });
    saveBarbers(barbers);
  }

  setSession({
    userId: id,
    role,
    loginAt: new Date().toISOString(),
  });

  return { success: true, user: newUser };
}

export function logout() {
  setSession(null);
  window.location.href = appUrl('index.html');
}

export function redirectByRole(user) {
  if (!user) {
    window.location.href = appUrl('login.html');
    return;
  }
  switch (user.role) {
    case 'admin':
      window.location.href = appUrl('admin/index.html');
      break;
    case 'barber':
      window.location.href = appUrl('barber/dashboard.html');
      break;
    default:
      window.location.href = appUrl('dashboard.html');
  }
}

export function updateProfile(updates) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: 'Not authenticated' };
  const users = getUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx === -1) return { success: false, error: 'User not found' };
  const { password: _ignore, ...safe } = updates;
  users[idx] = { ...users[idx], ...safe, password: users[idx].password };
  saveUsers(users);
  return { success: true, user: users[idx] };
}