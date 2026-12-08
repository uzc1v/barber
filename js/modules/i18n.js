/**
 * Multi-language support: Uzbek, Russian, English
 */

import CONFIG from './config.js';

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

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  if (!CONFIG.supportedLangs.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem(CONFIG.storageKeys.lang, lang);
  document.documentElement.lang = lang;
  applyTranslations();
}

export function t(key) {
  return translations[currentLang]?.[key] || translations.en[key] || key;
}

export function applyTranslations() {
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

export function initI18n() {
  document.documentElement.lang = currentLang;
  applyTranslations();
}