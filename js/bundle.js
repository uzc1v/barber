/* BARBERLY bundle */
(function(){
'use strict';

/* ===== js/modules/config.js ===== */

/**
 * BARBERLY Configuration
 * Demo mode uses localStorage. For production, set useSupabase = true
 * and provide your Supabase credentials via environment or config.
 */

const CONFIG = {
  appName: 'BARBERLY',
  version: '1.0.0',
  demoMode: true, // Set to false when using real backend

  // Supabase (fill in for production)
  supabase: {
    url: '', // e.g. https://xxxxx.supabase.co
    anonKey: '', // public anon key only — never service role key
  },

  // Defaults
  defaultLang: 'uz',
  supportedLangs: ['uz', 'ru', 'en'],
  currency: 'UZS',
  currencySymbol: "so'm",

  // Booking
  slotDuration: 30, // minutes
  bookingLeadHours: 2,
  maxAdvanceDays: 30,

  // Storage keys
  storageKeys: {
    users: 'barberly_users',
    session: 'barberly_session',
    barbers: 'barberly_barbers',
    services: 'barberly_services',
    bookings: 'barberly_bookings',
    reviews: 'barberly_reviews',
    favorites: 'barberly_favorites',
    notifications: 'barberly_notifications',
    settings: 'barberly_settings',
    lang: 'barberly_lang',
  },
};

CONFIG;

/* ===== js/modules/demoData.js ===== */

/**
 * Demo seed data for BARBERLY platform
 */

const DEMO_USERS = [
  {
    id: 'admin-1',
    email: 'admin@barberly.uz',
    password: 'admin123', // demo only
    role: 'admin',
    name: 'Super Admin',
    phone: '+998901112233',
    avatar: null,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'customer-1',
    email: 'ali@example.com',
    password: 'customer123',
    role: 'customer',
    name: 'Ali Valiyev',
    phone: '+998901234567',
    avatar: null,
    createdAt: '2024-06-15T00:00:00Z',
  },
  {
    id: 'customer-2',
    email: 'jasur@example.com',
    password: 'customer123',
    role: 'customer',
    name: 'Jasur Karimov',
    phone: '+998907654321',
    avatar: null,
    createdAt: '2024-08-20T00:00:00Z',
  },
  {
    id: 'barber-1',
    email: 'rustam@barberly.uz',
    password: 'barber123',
    role: 'barber',
    name: 'Rustam Abdullayev',
    phone: '+998901111111',
    avatar: null,
    createdAt: '2024-03-10T00:00:00Z',
  },
  {
    id: 'barber-2',
    email: 'sardor@barberly.uz',
    password: 'barber123',
    role: 'barber',
    name: 'Sardor Toshmatov',
    phone: '+998902222222',
    avatar: null,
    createdAt: '2024-04-05T00:00:00Z',
  },
  {
    id: 'barber-3',
    email: 'bobur@barberly.uz',
    password: 'barber123',
    role: 'barber',
    name: 'Bobur Rahimov',
    phone: '+998903333333',
    avatar: null,
    createdAt: '2024-05-12T00:00:00Z',
  },
];

const DEMO_BARBERS = [
  {
    id: 'barber-1',
    userId: 'barber-1',
    name: 'Rustam Abdullayev',
    specialty: 'Classic & Fade Specialist',
    bio: '10 yildan ortiq tajribaga ega professional barber. Classic soch turmagi va fade uslublarida usta. Har bir mijozga individual yondashuv.',
    city: 'Toshkent',
    address: 'Chilonzor, 12-mavze, 45-uy',
    experience: 10,
    rating: 4.9,
    reviewCount: 128,
    verified: true,
    status: 'active',
    priceFrom: 80000,
    avatar: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=400&fit=crop',
    cover: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=600&fit=crop',
    portfolio: [
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=400&fit=crop',
    ],
    workingHours: {
      mon: { open: '09:00', close: '20:00' },
      tue: { open: '09:00', close: '20:00' },
      wed: { open: '09:00', close: '20:00' },
      thu: { open: '09:00', close: '20:00' },
      fri: { open: '09:00', close: '21:00' },
      sat: { open: '10:00', close: '21:00' },
      sun: { open: '10:00', close: '18:00' },
    },
    services: ['svc-1', 'svc-2', 'svc-3', 'svc-4'],
  },
  {
    id: 'barber-2',
    userId: 'barber-2',
    name: 'Sardor Toshmatov',
    specialty: 'Modern Styles & Beard Design',
    bio: 'Zamonaviy soch turmaklari va soqol dizaynida mutaxassis. Yoshlar orasida mashhur. Kreativ yondashuv va sifat kafolati.',
    city: 'Toshkent',
    address: 'Yunusobod, 5-mavze',
    experience: 7,
    rating: 4.8,
    reviewCount: 95,
    verified: true,
    status: 'active',
    priceFrom: 70000,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    cover: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&h=600&fit=crop',
    portfolio: [
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=400&fit=crop',
    ],
    workingHours: {
      mon: { open: '10:00', close: '19:00' },
      tue: { open: '10:00', close: '19:00' },
      wed: { open: '10:00', close: '19:00' },
      thu: { open: '10:00', close: '19:00' },
      fri: { open: '10:00', close: '20:00' },
      sat: { open: '09:00', close: '20:00' },
      sun: null,
    },
    services: ['svc-1', 'svc-2', 'svc-5'],
  },
  {
    id: 'barber-3',
    userId: 'barber-3',
    name: 'Bobur Rahimov',
    specialty: 'Premium Grooming & Hot Towel',
    bio: 'Premium xizmatlar va hot towel shave. Luks tajriba istagan mijozlar uchun. 12 yillik tajriba.',
    city: 'Samarqand',
    address: 'Registon ko\'chasi, 8',
    experience: 12,
    rating: 5.0,
    reviewCount: 67,
    verified: true,
    status: 'active',
    priceFrom: 100000,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    cover: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=1200&h=600&fit=crop',
    portfolio: [
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop',
    ],
    workingHours: {
      mon: { open: '09:00', close: '18:00' },
      tue: { open: '09:00', close: '18:00' },
      wed: { open: '09:00', close: '18:00' },
      thu: { open: '09:00', close: '18:00' },
      fri: { open: '09:00', close: '18:00' },
      sat: { open: '10:00', close: '16:00' },
      sun: null,
    },
    services: ['svc-1', 'svc-3', 'svc-4', 'svc-6'],
  },
  {
    id: 'barber-4',
    userId: null,
    name: 'Dilshod Norboyev',
    specialty: 'Kids & Family Barber',
    bio: 'Bolalar va oilaviy soch olish xizmatlari. Sabr-toqatli va do\'stona muhit.',
    city: 'Toshkent',
    address: 'Mirzo Ulug\'bek, 22',
    experience: 5,
    rating: 4.7,
    reviewCount: 42,
    verified: false,
    status: 'pending',
    priceFrom: 50000,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    cover: null,
    portfolio: [],
    workingHours: {
      mon: { open: '09:00', close: '19:00' },
      tue: { open: '09:00', close: '19:00' },
      wed: { open: '09:00', close: '19:00' },
      thu: { open: '09:00', close: '19:00' },
      fri: { open: '09:00', close: '19:00' },
      sat: { open: '09:00', close: '17:00' },
      sun: null,
    },
    services: ['svc-1', 'svc-7'],
  },
];

const DEMO_SERVICES = [
  { id: 'svc-1', name: { uz: 'Soch olish', ru: 'Стрижка', en: 'Haircut' }, nameKey: 'haircut', price: 80000, duration: 30, category: 'hair', popular: true },
  { id: 'svc-2', name: { uz: 'Fade soch turmagi', ru: 'Фейд', en: 'Fade Cut' }, nameKey: 'fade', price: 100000, duration: 45, category: 'hair', popular: true },
  { id: 'svc-3', name: { uz: 'Soqol olish', ru: 'Бритьё', en: 'Beard Trim' }, nameKey: 'beard', price: 50000, duration: 20, category: 'beard', popular: true },
  { id: 'svc-4', name: { uz: 'Hot Towel Shave', ru: 'Горячее бритьё', en: 'Hot Towel Shave' }, nameKey: 'hot_towel', price: 120000, duration: 40, category: 'beard', popular: false },
  { id: 'svc-5', name: { uz: 'Soch + Soqol', ru: 'Стрижка + Борода', en: 'Haircut + Beard' }, nameKey: 'combo', price: 120000, duration: 50, category: 'combo', popular: true },
  { id: 'svc-6', name: { uz: 'Premium Grooming', ru: 'Премиум уход', en: 'Premium Grooming' }, nameKey: 'premium', price: 200000, duration: 75, category: 'premium', popular: false },
  { id: 'svc-7', name: { uz: 'Bolalar soch olish', ru: 'Детская стрижка', en: 'Kids Haircut' }, nameKey: 'kids', price: 50000, duration: 25, category: 'kids', popular: false },
];

const DEMO_BOOKINGS = [
  {
    id: 'bk-1',
    customerId: 'customer-1',
    customerName: 'Ali Valiyev',
    customerPhone: '+998901234567',
    barberId: 'barber-1',
    serviceId: 'svc-2',
    date: '2026-12-10',
    time: '14:00',
    status: 'confirmed',
    price: 100000,
    createdAt: '2026-12-05T10:00:00Z',
    notes: '',
  },
  {
    id: 'bk-2',
    customerId: 'customer-2',
    customerName: 'Jasur Karimov',
    customerPhone: '+998907654321',
    barberId: 'barber-1',
    serviceId: 'svc-5',
    date: '2026-12-09',
    time: '11:00',
    status: 'pending',
    price: 120000,
    createdAt: '2026-12-07T08:30:00Z',
    notes: '',
  },
  {
    id: 'bk-3',
    customerId: 'customer-1',
    customerName: 'Ali Valiyev',
    customerPhone: '+998901234567',
    barberId: 'barber-2',
    serviceId: 'svc-1',
    date: '2026-11-20',
    time: '16:00',
    status: 'completed',
    price: 80000,
    createdAt: '2026-11-15T12:00:00Z',
    notes: '',
  },
];

const DEMO_REVIEWS = [
  {
    id: 'rev-1',
    barberId: 'barber-1',
    customerId: 'customer-1',
    customerName: 'Ali Valiyev',
    rating: 5,
    text: 'Ajoyib xizmat! Rustam aka juda professional. Fade soch turmagi a\'lo darajada chiqdi.',
    createdAt: '2026-11-21T10:00:00Z',
  },
  {
    id: 'rev-2',
    barberId: 'barber-1',
    customerId: 'customer-2',
    customerName: 'Jasur Karimov',
    rating: 5,
    text: 'Eng yaxshi barber Toshkentda. Har doim sifatli ish.',
    createdAt: '2026-10-15T14:00:00Z',
  },
  {
    id: 'rev-3',
    barberId: 'barber-2',
    customerId: 'customer-1',
    customerName: 'Ali Valiyev',
    rating: 4,
    text: 'Yaxshi, lekin biroz kechikish bo\'ldi. Natija zo\'r.',
    createdAt: '2026-11-21T18:00:00Z',
  },
];

const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'customer-1',
    title: 'Buyurtma tasdiqlandi',
    message: 'Rustam Abdullayev bilan 10-dekabr 14:00 dagi buyurtmangiz tasdiqlandi.',
    type: 'booking',
    read: false,
    createdAt: '2026-12-05T11:00:00Z',
  },
  {
    id: 'notif-2',
    userId: 'barber-1',
    title: 'Yangi buyurtma',
    message: 'Jasur Karimov yangi buyurtma qoldirdi — 9-dekabr 11:00.',
    type: 'booking',
    read: false,
    createdAt: '2026-12-07T08:35:00Z',
  },
];

function seedDemoData() {
  const keys = {
    users: 'barberly_users',
    barbers: 'barberly_barbers',
    services: 'barberly_services',
    bookings: 'barberly_bookings',
    reviews: 'barberly_reviews',
    notifications: 'barberly_notifications',
    favorites: 'barberly_favorites',
  };

  if (!localStorage.getItem(keys.users)) {
    localStorage.setItem(keys.users, JSON.stringify(DEMO_USERS));
  }
  if (!localStorage.getItem(keys.barbers)) {
    localStorage.setItem(keys.barbers, JSON.stringify(DEMO_BARBERS));
  }
  if (!localStorage.getItem(keys.services)) {
    localStorage.setItem(keys.services, JSON.stringify(DEMO_SERVICES));
  }
  if (!localStorage.getItem(keys.bookings)) {
    localStorage.setItem(keys.bookings, JSON.stringify(DEMO_BOOKINGS));
  }
  if (!localStorage.getItem(keys.reviews)) {
    localStorage.setItem(keys.reviews, JSON.stringify(DEMO_REVIEWS));
  }
  if (!localStorage.getItem(keys.notifications)) {
    localStorage.setItem(keys.notifications, JSON.stringify(DEMO_NOTIFICATIONS));
  }
  if (!localStorage.getItem(keys.favorites)) {
    localStorage.setItem(keys.favorites, JSON.stringify({}));
  }
}

/* ===== js/modules/storage.js ===== */

/**
 * Simple localStorage wrapper for demo mode
 */



function get(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function set(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function remove(key) {
  localStorage.removeItem(key);
}

function getUsers() {
  return get(CONFIG.storageKeys.users, []);
}

function saveUsers(users) {
  set(CONFIG.storageKeys.users, users);
}

function getBarbers() {
  return get(CONFIG.storageKeys.barbers, []);
}

function saveBarbers(barbers) {
  set(CONFIG.storageKeys.barbers, barbers);
}

function getServices() {
  return get(CONFIG.storageKeys.services, []);
}

function saveServices(services) {
  set(CONFIG.storageKeys.services, services);
}

function getBookings() {
  return get(CONFIG.storageKeys.bookings, []);
}

function saveBookings(bookings) {
  set(CONFIG.storageKeys.bookings, bookings);
}

function getReviews() {
  return get(CONFIG.storageKeys.reviews, []);
}

function saveReviews(reviews) {
  set(CONFIG.storageKeys.reviews, reviews);
}

function getNotifications() {
  return get(CONFIG.storageKeys.notifications, []);
}

function saveNotifications(notifs) {
  set(CONFIG.storageKeys.notifications, notifs);
}

function getFavorites() {
  return get(CONFIG.storageKeys.favorites, {});
}

function saveFavorites(favs) {
  set(CONFIG.storageKeys.favorites, favs);
}

function getSession() {
  return get(CONFIG.storageKeys.session, null);
}

function setSession(session) {
  if (session) {
    set(CONFIG.storageKeys.session, session);
  } else {
    remove(CONFIG.storageKeys.session);
  }
}

/* ===== js/modules/auth.js ===== */

/**
 * Authentication & session management (demo mode)
 * In production, replace with Supabase Auth calls.
 */




/** Resolve path relative to current page (works from / and /admin/ /barber/) */
function appUrl(path) {
  const clean = String(path || '').replace(/^\//, '');
  const inSubdir = /\/(admin|barber)(\/|$)/.test(window.location.pathname);
  return (inSubdir ? '../' : './') + clean;
}

function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  const users = getUsers();
  return users.find(u => u.id === session.userId) || null;
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function hasRole(role) {
  const user = getCurrentUser();
  return user && user.role === role;
}

function requireAuth(roles = []) {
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

function login(email, password) {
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

function register({ name, email, phone, password, role = 'customer' }) {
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

function logout() {
  setSession(null);
  window.location.href = appUrl('index.html');
}

function redirectByRole(user) {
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

function updateProfile(updates) {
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

/* ===== js/modules/booking.js ===== */

/**
 * Booking system logic
 */






/** Local YYYY-MM-DD (avoid UTC shift from toISOString) */
function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}


function getAvailableSlots(barberId, dateStr) {
  const barbers = getBarbers();
  const barber = barbers.find(b => b.id === barberId);
  if (!barber || !barber.workingHours) return [];

  const date = new Date(dateStr + 'T00:00:00');
  const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const dayKey = dayKeys[date.getDay()];
  const hours = barber.workingHours[dayKey];
  if (!hours) return [];

  const bookings = getBookings().filter(
    b => b.barberId === barberId && b.date === dateStr && ['pending', 'confirmed'].includes(b.status)
  );
  const bookedTimes = new Set(bookings.map(b => b.time));

  const slots = [];
  const [openH, openM] = hours.open.split(':').map(Number);
  const [closeH, closeM] = hours.close.split(':').map(Number);
  let current = openH * 60 + openM;
  const end = closeH * 60 + closeM;
  const duration = CONFIG.slotDuration;

  const now = new Date();
  const isToday = dateStr === localDateStr(now);
  const leadMinutes = CONFIG.bookingLeadHours * 60;

  while (current + duration <= end) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    let available = !bookedTimes.has(time);

    if (isToday) {
      const slotMinutes = h * 60 + m;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      if (slotMinutes < nowMinutes + leadMinutes) available = false;
    }

    slots.push({ time, available });
    current += duration;
  }
  return slots;
}

function createBooking({ barberId, serviceId, date, time, customerName, customerPhone, notes = '' }) {
  const user = getCurrentUser();
  const services = getServices();
  const service = services.find(s => s.id === serviceId);
  if (!service) return { success: false, error: 'Service not found' };

  // Server-side style check: slot still free?
  const slots = getAvailableSlots(barberId, date);
  const slot = slots.find(s => s.time === time);
  if (!slot || !slot.available) {
    return { success: false, error: 'Bu vaqt band. Boshqa vaqt tanlang.' };
  }

  const bookings = getBookings();
  const id = 'bk-' + Date.now();
  const booking = {
    id,
    customerId: user?.id || null,
    customerName: customerName || user?.name || '',
    customerPhone: customerPhone || user?.phone || '',
    barberId,
    serviceId,
    date,
    time,
    status: 'pending',
    price: service.price,
    createdAt: new Date().toISOString(),
    notes,
  };
  bookings.push(booking);
  saveBookings(bookings);
  return { success: true, booking };
}

function updateBookingStatus(bookingId, status, actorRole) {
  const allowed = {
    barber: ['confirmed', 'cancelled', 'completed'],
    admin: ['confirmed', 'cancelled', 'completed', 'pending'],
    customer: ['cancelled'],
  };
  if (!allowed[actorRole]?.includes(status)) {
    return { success: false, error: 'Permission denied' };
  }

  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return { success: false, error: 'Booking not found' };

  // Customer can only cancel their own pending/confirmed
  if (actorRole === 'customer') {
    const user = getCurrentUser();
    if (bookings[idx].customerId !== user?.id) {
      return { success: false, error: 'Permission denied' };
    }
    if (!['pending', 'confirmed'].includes(bookings[idx].status)) {
      return { success: false, error: 'Cannot cancel this booking' };
    }
  }

  bookings[idx].status = status;
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  return { success: true, booking: bookings[idx] };
}

function getBookingsForUser(userId, role) {
  const bookings = getBookings();
  if (role === 'admin') return bookings;
  if (role === 'barber') return bookings.filter(b => b.barberId === userId);
  return bookings.filter(b => b.customerId === userId);
}

/* ===== js/modules/i18n.js ===== */

/**
 * Multi-language support: Uzbek, Russian, English
 */



const translations = {
  uz: {
    // Nav
    'nav.home': 'Bosh sahifa',
    'nav.barbers': 'Barberlar',
    'nav.how': 'Qanday ishlaydi',
    'nav.login': 'Kirish',
    'nav.register': 'Ro\'yxatdan o\'tish',
    'nav.dashboard': 'Kabinet',
    'nav.logout': 'Chiqish',
    'nav.become': 'Barber bo\'lish',

    // Hero
    'hero.badge': 'Premium Barber Platformasi',
    'hero.title': 'O\'zingizga mos <span>barberni</span> toping.',
    'hero.desc': 'Eng yaxshi professional barberlar bilan onlayn buyurtma qiling. Sifat, qulaylik va ishonch bir joyda.',
    'hero.explore': 'Barberlarni ko\'rish',
    'hero.become': 'Barber bo\'lish',
    'hero.search': 'Ism, shahar yoki xizmat qidirish...',
    'hero.searchBtn': 'Qidirish',

    // Sections
    'featured.title': 'Tanlangan Barberlar',
    'featured.subtitle': 'Eng yuqori reytingli va tasdiqlangan mutaxassislar',
    'services.title': 'Mashhur Xizmatlar',
    'services.subtitle': 'Eng ko\'p buyurtma qilinadigan xizmatlar',
    'how.title': 'Qanday ishlaydi',
    'how.subtitle': 'Uch oddiy qadamda professional xizmat',
    'how.step1': 'Barber tanlang',
    'how.step1desc': 'Reyting, narx va joylashuv bo\'yicha eng mos barberni toping.',
    'how.step2': 'Vaqt band qiling',
    'how.step2desc': 'Bo\'sh vaqtlarni ko\'ring va onlayn buyurtma qiling.',
    'how.step3': 'Kelib oling',
    'how.step3desc': 'Belgilangan vaqtda keling va professional xizmatdan bahramand bo\'ling.',
    'reviews.title': 'Mijozlar fikrlari',
    'stats.barbers': 'Barberlar',
    'stats.customers': 'Mijozlar',
    'stats.bookings': 'Buyurtmalar',
    'stats.rating': 'O\'rtacha reyting',
    'cta.title': 'Professional barbermisiz?',
    'cta.desc': 'BARBERLY platformasiga qo\'shiling va yangi mijozlarni jalb qiling.',
    'cta.btn': 'Hozir qo\'shiling',

    // Common
    'common.viewProfile': 'Profilni ko\'rish',
    'common.book': 'Buyurtma qilish',
    'common.from': 'dan',
    'common.verified': 'Tasdiqlangan',
    'common.years': 'yil',
    'common.reviews': 'sharh',
    'common.loading': 'Yuklanmoqda...',
    'common.save': 'Saqlash',
    'common.cancel': 'Bekor qilish',
    'common.confirm': 'Tasdiqlash',
    'common.delete': 'O\'chirish',
    'common.edit': 'Tahrirlash',
    'common.back': 'Orqaga',
    'common.next': 'Keyingi',
    'common.search': 'Qidirish',
    'common.filter': 'Filter',
    'common.all': 'Hammasi',
    'common.noResults': 'Natija topilmadi',
    'common.error': 'Xatolik yuz berdi',
    'common.success': 'Muvaffaqiyatli',

    // Auth
    'auth.login': 'Kirish',
    'auth.register': 'Ro\'yxatdan o\'tish',
    'auth.email': 'Email',
    'auth.password': 'Parol',
    'auth.name': 'Ism Familiya',
    'auth.phone': 'Telefon',
    'auth.role': 'Men ...',
    'auth.customer': 'Mijozman',
    'auth.barber': 'Barberman',
    'auth.noAccount': 'Hisobingiz yo\'qmi?',
    'auth.hasAccount': 'Allaqachon hisobingiz bormi?',
    'auth.forgot': 'Parolni unutdingizmi?',
    'auth.loginSuccess': 'Muvaffaqiyatli kirdingiz',
    'auth.registerSuccess': 'Ro\'yxatdan o\'tdingiz',

    // Booking
    'booking.title': 'Buyurtma qilish',
    'booking.selectService': 'Xizmatni tanlang',
    'booking.selectDate': 'Sanani tanlang',
    'booking.selectTime': 'Vaqtni tanlang',
    'booking.yourInfo': 'Ma\'lumotlaringiz',
    'booking.confirm': 'Buyurtmani tasdiqlash',
    'booking.success': 'Buyurtma muvaffaqiyatli yaratildi!',
    'booking.pending': 'Kutilmoqda',
    'booking.confirmed': 'Tasdiqlangan',
    'booking.completed': 'Bajarilgan',
    'booking.cancelled': 'Bekor qilingan',

    // Footer
    'footer.desc': 'Professional barberlar platformasi. Sifatli xizmat, onlayn buyurtma va ishonch.',
    'footer.company': 'Kompaniya',
    'footer.support': 'Yordam',
    'footer.legal': 'Huquqiy',
    'footer.rights': 'Barcha huquqlar himoyalangan.',
  },

  ru: {
    'nav.home': 'Главная',
    'nav.barbers': 'Барберы',
    'nav.how': 'Как это работает',
    'nav.login': 'Войти',
    'nav.register': 'Регистрация',
    'nav.dashboard': 'Кабинет',
    'nav.logout': 'Выйти',
    'nav.become': 'Стать барбером',

    'hero.badge': 'Премиум платформа барберов',
    'hero.title': 'Найдите своего идеального <span>барбера</span>.',
    'hero.desc': 'Записывайтесь онлайн к лучшим профессиональным барберам. Качество, удобство и доверие в одном месте.',
    'hero.explore': 'Смотреть барберов',
    'hero.become': 'Стать барбером',
    'hero.search': 'Поиск по имени, городу или услуге...',
    'hero.searchBtn': 'Найти',

    'featured.title': 'Избранные барберы',
    'featured.subtitle': 'Специалисты с высоким рейтингом и верификацией',
    'services.title': 'Популярные услуги',
    'services.subtitle': 'Самые востребованные услуги',
    'how.title': 'Как это работает',
    'how.subtitle': 'Профессиональный сервис в три простых шага',
    'how.step1': 'Выберите барбера',
    'how.step1desc': 'Найдите подходящего мастера по рейтингу, цене и локации.',
    'how.step2': 'Забронируйте время',
    'how.step2desc': 'Посмотрите свободные слоты и запишитесь онлайн.',
    'how.step3': 'Приходите',
    'how.step3desc': 'Приходите в назначенное время и наслаждайтесь сервисом.',
    'reviews.title': 'Отзывы клиентов',
    'stats.barbers': 'Барберы',
    'stats.customers': 'Клиенты',
    'stats.bookings': 'Записи',
    'stats.rating': 'Средний рейтинг',
    'cta.title': 'Вы профессиональный барбер?',
    'cta.desc': 'Присоединяйтесь к BARBERLY и привлекайте новых клиентов.',
    'cta.btn': 'Присоединиться',

    'common.viewProfile': 'Смотреть профиль',
    'common.book': 'Записаться',
    'common.from': 'от',
    'common.verified': 'Проверен',
    'common.years': 'лет',
    'common.reviews': 'отзывов',
    'common.loading': 'Загрузка...',
    'common.save': 'Сохранить',
    'common.cancel': 'Отмена',
    'common.confirm': 'Подтвердить',
    'common.delete': 'Удалить',
    'common.edit': 'Редактировать',
    'common.back': 'Назад',
    'common.next': 'Далее',
    'common.search': 'Поиск',
    'common.filter': 'Фильтр',
    'common.all': 'Все',
    'common.noResults': 'Ничего не найдено',
    'common.error': 'Произошла ошибка',
    'common.success': 'Успешно',

    'auth.login': 'Войти',
    'auth.register': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя Фамилия',
    'auth.phone': 'Телефон',
    'auth.role': 'Я ...',
    'auth.customer': 'Клиент',
    'auth.barber': 'Барбер',
    'auth.noAccount': 'Нет аккаунта?',
    'auth.hasAccount': 'Уже есть аккаунт?',
    'auth.forgot': 'Забыли пароль?',
    'auth.loginSuccess': 'Вы успешно вошли',
    'auth.registerSuccess': 'Регистрация успешна',

    'booking.title': 'Запись',
    'booking.selectService': 'Выберите услугу',
    'booking.selectDate': 'Выберите дату',
    'booking.selectTime': 'Выберите время',
    'booking.yourInfo': 'Ваши данные',
    'booking.confirm': 'Подтвердить запись',
    'booking.success': 'Запись успешно создана!',
    'booking.pending': 'Ожидает',
    'booking.confirmed': 'Подтверждена',
    'booking.completed': 'Завершена',
    'booking.cancelled': 'Отменена',

    'footer.desc': 'Платформа профессиональных барберов. Качественный сервис, онлайн-запись и доверие.',
    'footer.company': 'Компания',
    'footer.support': 'Поддержка',
    'footer.legal': 'Правовая информация',
    'footer.rights': 'Все права защищены.',
  },

  en: {
    'nav.home': 'Home',
    'nav.barbers': 'Barbers',
    'nav.how': 'How it works',
    'nav.login': 'Login',
    'nav.register': 'Sign up',
    'nav.dashboard': 'Dashboard',
    'nav.logout': 'Logout',
    'nav.become': 'Become a Barber',

    'hero.badge': 'Premium Barber Platform',
    'hero.title': 'Find Your Perfect <span>Barber</span>.',
    'hero.desc': 'Book online with the best professional barbers. Quality, convenience and trust in one place.',
    'hero.explore': 'Explore Barbers',
    'hero.become': 'Become a Barber',
    'hero.search': 'Search by name, city or service...',
    'hero.searchBtn': 'Search',

    'featured.title': 'Featured Barbers',
    'featured.subtitle': 'Top-rated and verified professionals',
    'services.title': 'Popular Services',
    'services.subtitle': 'Most booked services',
    'how.title': 'How It Works',
    'how.subtitle': 'Professional service in three simple steps',
    'how.step1': 'Choose a Barber',
    'how.step1desc': 'Find the right professional by rating, price and location.',
    'how.step2': 'Book a Time',
    'how.step2desc': 'See available slots and book online instantly.',
    'how.step3': 'Show Up',
    'how.step3desc': 'Arrive at the scheduled time and enjoy the service.',
    'reviews.title': 'Customer Reviews',
    'stats.barbers': 'Barbers',
    'stats.customers': 'Customers',
    'stats.bookings': 'Bookings',
    'stats.rating': 'Avg. Rating',
    'cta.title': 'Are you a professional barber?',
    'cta.desc': 'Join the BARBERLY platform and attract new clients.',
    'cta.btn': 'Join Now',

    'common.viewProfile': 'View Profile',
    'common.book': 'Book Now',
    'common.from': 'from',
    'common.verified': 'Verified',
    'common.years': 'yrs',
    'common.reviews': 'reviews',
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.noResults': 'No results found',
    'common.error': 'An error occurred',
    'common.success': 'Success',

    'auth.login': 'Login',
    'auth.register': 'Sign up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.phone': 'Phone',
    'auth.role': 'I am a ...',
    'auth.customer': 'Customer',
    'auth.barber': 'Barber',
    'auth.noAccount': 'Don\'t have an account?',
    'auth.hasAccount': 'Already have an account?',
    'auth.forgot': 'Forgot password?',
    'auth.loginSuccess': 'Logged in successfully',
    'auth.registerSuccess': 'Registration successful',

    'booking.title': 'Book Appointment',
    'booking.selectService': 'Select a service',
    'booking.selectDate': 'Select a date',
    'booking.selectTime': 'Select a time',
    'booking.yourInfo': 'Your details',
    'booking.confirm': 'Confirm Booking',
    'booking.success': 'Booking created successfully!',
    'booking.pending': 'Pending',
    'booking.confirmed': 'Confirmed',
    'booking.completed': 'Completed',
    'booking.cancelled': 'Cancelled',

    'footer.desc': 'Professional barbers platform. Quality service, online booking and trust.',
    'footer.company': 'Company',
    'footer.support': 'Support',
    'footer.legal': 'Legal',
    'footer.rights': 'All rights reserved.',
  },
};

let currentLang = CONFIG.defaultLang;
try {
  if (typeof localStorage !== 'undefined') {
    currentLang = localStorage.getItem(CONFIG.storageKeys.lang) || CONFIG.defaultLang;
  }
} catch (_) {}

function getLang() {
  return currentLang;
}

function setLang(lang) {
  if (!CONFIG.supportedLangs.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem(CONFIG.storageKeys.lang, lang);
  document.documentElement.lang = lang;
  applyTranslations();
}

function t(key) {
  return translations[currentLang]?.[key] || translations.en[key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = translation;
    } else {
      el.textContent = translation;
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
}

function initI18n() {
  document.documentElement.lang = currentLang;
  applyTranslations();
}

/* ===== js/modules/ui.js ===== */

/**
 * UI helpers: toast, modal, formatters
 */

function toast(message, type = 'success', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(el);

  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(40px)';
    el.style.transition = 'all 0.3s ease';
    setTimeout(() => el.remove(), 300);
  }, duration);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatPrice(amount, symbol = "so'm") {
  return new Intl.NumberFormat('uz-UZ').format(amount) + ' ' + symbol;
}

function formatDate(dateStr, lang = 'uz') {
  const d = new Date(dateStr);
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : lang === 'ru' ? 'ru-RU' : 'uz-UZ', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function starsHtml(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<span class="stars">';
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i === full && half) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77V2z" opacity="0.4"/><path d="M12 2v15.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" style="opacity:0.3"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  html += '</span>';
  return html;
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initModals() {
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const overlay = btn.closest('.modal-overlay');
      if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

function getInitials(name) {
  return (name || '?')
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function avatarUrl(user, size = 100) {
  if (user?.avatar) return user.avatar;
  const name = encodeURIComponent(user?.name || 'User');
  return `https://ui-avatars.com/api/?name=${name}&background=C9A45C&color=0B0B0D&size=${size}&bold=true`;
}

/* ===== app.js ===== */

/**
 * BARBERLY main application bootstrap
 */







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


/* expose API globally for page scripts */
window.CONFIG = typeof CONFIG !== 'undefined' ? CONFIG : window.CONFIG;
window.seedDemoData = seedDemoData;
window.getUsers = getUsers;
window.saveUsers = saveUsers;
window.getBarbers = getBarbers;
window.saveBarbers = saveBarbers;
window.getServices = getServices;
window.saveServices = saveServices;
window.getBookings = getBookings;
window.saveBookings = saveBookings;
window.getReviews = getReviews;
window.saveReviews = saveReviews;
window.getNotifications = getNotifications;
window.saveNotifications = saveNotifications;
window.getFavorites = getFavorites;
window.saveFavorites = saveFavorites;
window.getSession = getSession;
window.setSession = setSession;
window.getCurrentUser = getCurrentUser;
window.isLoggedIn = isLoggedIn;
window.hasRole = hasRole;
window.requireAuth = requireAuth;
window.login = login;
window.register = register;
window.logout = logout;
window.redirectByRole = redirectByRole;
window.updateProfile = updateProfile;
window.appUrl = appUrl;
window.getAvailableSlots = getAvailableSlots;
window.createBooking = createBooking;
window.updateBookingStatus = updateBookingStatus;
window.getBookingsForUser = getBookingsForUser;
window.localDateStr = localDateStr;
window.getLang = getLang;
window.setLang = setLang;
window.t = t;
window.applyTranslations = applyTranslations;
window.initI18n = initI18n;
window.toast = toast;
window.formatPrice = formatPrice;
window.formatDate = formatDate;
window.starsHtml = starsHtml;
window.initScrollReveal = initScrollReveal;
window.initNavbarScroll = initNavbarScroll;
window.initMobileMenu = initMobileMenu;
window.openModal = openModal;
window.closeModal = closeModal;
window.initModals = initModals;
window.getInitials = getInitials;
window.avatarUrl = avatarUrl;
window.escapeHtml = escapeHtml;

})();
