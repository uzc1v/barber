/**
 * Demo seed data for BARBERLY platform
 */

export const DEMO_USERS = [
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

export const DEMO_BARBERS = [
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

export const DEMO_SERVICES = [
  { id: 'svc-1', name: { uz: 'Soch olish', ru: 'Стрижка', en: 'Haircut' }, nameKey: 'haircut', price: 80000, duration: 30, category: 'hair', popular: true },
  { id: 'svc-2', name: { uz: 'Fade soch turmagi', ru: 'Фейд', en: 'Fade Cut' }, nameKey: 'fade', price: 100000, duration: 45, category: 'hair', popular: true },
  { id: 'svc-3', name: { uz: 'Soqol olish', ru: 'Бритьё', en: 'Beard Trim' }, nameKey: 'beard', price: 50000, duration: 20, category: 'beard', popular: true },
  { id: 'svc-4', name: { uz: 'Hot Towel Shave', ru: 'Горячее бритьё', en: 'Hot Towel Shave' }, nameKey: 'hot_towel', price: 120000, duration: 40, category: 'beard', popular: false },
  { id: 'svc-5', name: { uz: 'Soch + Soqol', ru: 'Стрижка + Борода', en: 'Haircut + Beard' }, nameKey: 'combo', price: 120000, duration: 50, category: 'combo', popular: true },
  { id: 'svc-6', name: { uz: 'Premium Grooming', ru: 'Премиум уход', en: 'Premium Grooming' }, nameKey: 'premium', price: 200000, duration: 75, category: 'premium', popular: false },
  { id: 'svc-7', name: { uz: 'Bolalar soch olish', ru: 'Детская стрижка', en: 'Kids Haircut' }, nameKey: 'kids', price: 50000, duration: 25, category: 'kids', popular: false },
];

export const DEMO_BOOKINGS = [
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

export const DEMO_REVIEWS = [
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

export const DEMO_NOTIFICATIONS = [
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

export function seedDemoData() {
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