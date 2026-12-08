/**
 * Simple localStorage wrapper for demo mode
 */

import CONFIG from './config.js';

export function get(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function set(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function remove(key) {
  localStorage.removeItem(key);
}

export function getUsers() {
  return get(CONFIG.storageKeys.users, []);
}

export function saveUsers(users) {
  set(CONFIG.storageKeys.users, users);
}

export function getBarbers() {
  return get(CONFIG.storageKeys.barbers, []);
}

export function saveBarbers(barbers) {
  set(CONFIG.storageKeys.barbers, barbers);
}

export function getServices() {
  return get(CONFIG.storageKeys.services, []);
}

export function saveServices(services) {
  set(CONFIG.storageKeys.services, services);
}

export function getBookings() {
  return get(CONFIG.storageKeys.bookings, []);
}

export function saveBookings(bookings) {
  set(CONFIG.storageKeys.bookings, bookings);
}

export function getReviews() {
  return get(CONFIG.storageKeys.reviews, []);
}

export function saveReviews(reviews) {
  set(CONFIG.storageKeys.reviews, reviews);
}

export function getNotifications() {
  return get(CONFIG.storageKeys.notifications, []);
}

export function saveNotifications(notifs) {
  set(CONFIG.storageKeys.notifications, notifs);
}

export function getFavorites() {
  return get(CONFIG.storageKeys.favorites, {});
}

export function saveFavorites(favs) {
  set(CONFIG.storageKeys.favorites, favs);
}

export function getSession() {
  return get(CONFIG.storageKeys.session, null);
}

export function setSession(session) {
  if (session) {
    set(CONFIG.storageKeys.session, session);
  } else {
    remove(CONFIG.storageKeys.session);
  }
}