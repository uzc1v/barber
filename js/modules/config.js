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

export default CONFIG;