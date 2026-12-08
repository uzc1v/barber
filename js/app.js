/**
 * BARBERLY main application bootstrap
 */

import { seedDemoData } from './modules/demoData.js';
import { initI18n, setLang, getLang, t } from './modules/i18n.js';
import { getCurrentUser, logout, isLoggedIn } from './modules/auth.js';
import {
  initScrollReveal,
  initNavbarScroll,
  initMobileMenu,
  initModals,
  toast,
  avatarUrl,
} from './modules/ui.js';
import CONFIG from './modules/config.js';

seedDemoData();

function updateNavbarAuth() {
  const user = getCurrentUser();
  const authGuest = document.querySelectorAll('[data-auth="guest"]');
  const authUser = document.querySelectorAll('[data-auth="user"]');
  const userNameEls = document.querySelectorAll('[data-user-name]');
  const userAvatarEls = document.querySelectorAll('[data-user-avatar]');

  if (user) {
    authGuest.forEach(el => {
      el.classList.add('hidden');
      el.style.display = 'none';
    });
    authUser.forEach(el => {
      el.classList.remove('hidden');
      // restore flex if it was intended
      if (el.getAttribute('style') && el.getAttribute('style').includes('flex')) {
        el.style.display = 'flex';
      } else {
        el.style.display = '';
      }
    });
    userNameEls.forEach(el => { el.textContent = user.name; });
    userAvatarEls.forEach(el => {
      if (el.tagName === 'IMG') el.src = avatarUrl(user, 72);
    });
  } else {
    authGuest.forEach(el => {
      el.classList.remove('hidden');
      el.style.display = '';
    });
    authUser.forEach(el => {
      el.classList.add('hidden');
      el.style.display = 'none';
    });
  }
}

function initLangSwitcher() {
  const btn = document.querySelector('.lang-btn');
  const dropdown = document.querySelector('.lang-dropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => dropdown.classList.remove('active'));

  dropdown.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const lang = opt.dataset.lang;
      setLang(lang);
      dropdown.classList.remove('active');
      dropdown.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const label = btn.querySelector('.lang-label');
      if (label) label.textContent = lang.toUpperCase();
    });
  });

  const current = getLang();
  const label = btn.querySelector('.lang-label');
  if (label) label.textContent = current.toUpperCase();
  dropdown.querySelectorAll('.lang-option').forEach(o => {
    o.classList.toggle('active', o.dataset.lang === current);
  });
}

function initLogout() {
  document.querySelectorAll('[data-logout]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  });
}

window.Barberly = {
  t,
  getLang,
  setLang,
  toast,
  getCurrentUser,
  isLoggedIn,
  CONFIG,
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    initI18n();
    updateNavbarAuth();
    initLangSwitcher();
    initLogout();
    initNavbarScroll();
    initMobileMenu();
    initModals();
    initScrollReveal();
  } catch (err) {
    console.error('BARBERLY init error:', err);
  }
});
