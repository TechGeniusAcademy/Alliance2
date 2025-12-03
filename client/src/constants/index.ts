// ==========================================
// ALLIANCE - Constants
// ==========================================

// ---------- Colors ----------
export const COLORS = {
  primary: '#1A365D',
  secondary: '#8B4513',
  accent: '#D69E2E',
  
  background: '#F7FAFC',
  surface: '#FFFFFF',
  
  textPrimary: '#1A202C',
  textSecondary: '#4A5568',
  border: '#E2E8F0',
  
  success: '#38A169',
  warning: '#D69E2E',
  error: '#E53E3E',
  info: '#3182CE',
} as const;

// ---------- Breakpoints ----------
export const BREAKPOINTS = {
  mobileS: 320,
  mobileM: 375,
  mobileL: 425,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
  desktopL: 1920,
} as const;

// ---------- Routes ----------
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  HOW_IT_WORKS: '/how-it-works',
  CATEGORIES: '/categories',
  CATEGORY_DETAIL: '/categories/:slug',
  MASTERS: '/masters',
  MASTER_PROFILE: '/masters/:id',
  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:id',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  PRICING: '/pricing',
  BLOG: '/blog',
  BLOG_ARTICLE: '/blog/:slug',
  CONTACT: '/contact',
  FAQ: '/faq',
  TERMS: '/terms',
  PRIVACY: '/privacy',
  
  // Dashboard
  DASHBOARD: '/dashboard',
  DASHBOARD_PROFILE: '/dashboard/profile',
  DASHBOARD_PORTFOLIO: '/dashboard/portfolio',
  DASHBOARD_ORDERS: '/dashboard/orders',
  DASHBOARD_MESSAGES: '/dashboard/messages',
  DASHBOARD_REVIEWS: '/dashboard/reviews',
  DASHBOARD_STATISTICS: '/dashboard/statistics',
  DASHBOARD_FINANCES: '/dashboard/finances',
  DASHBOARD_SETTINGS: '/dashboard/settings',
} as const;

// ---------- Languages ----------
export const LANGUAGES = [
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақша' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'en', name: 'English', nativeName: 'English' },
] as const;

export const DEFAULT_LANGUAGE = 'ru';

// ---------- Categories ----------
export const CATEGORY_SLUGS = {
  KORPUSNAYA: 'korpusnaya-mebel',
  KITCHEN: 'kuhonnaya-mebel',
  SOFT: 'myagkaya-mebel',
  OFFICE: 'ofisnaya-mebel',
  KIDS: 'detskaya-mebel',
  BATHROOM: 'mebel-dlya-vannoy',
  HALLWAY: 'mebel-dlya-prihozhey',
  BEDROOM: 'spalnaya-mebel',
  DESIGN_3D: '3d-modelirovanie',
  BLUEPRINTS: 'chertezhi-proekty',
  INTERIOR_DESIGN: 'dizayn-interyerov',
  MATERIALS: 'podbor-materialov',
  ASSEMBLY: 'sborka-mebeli',
  RESTORATION: 'restavratsiya',
  REPAIR: 'remont-mebeli',
  UPHOLSTERY: 'peretyazhka-mebeli',
  DISASSEMBLY: 'demontazh-vyvoz',
} as const;

// ---------- Cities ----------
export const CITIES = [
  'Алматы',
  'Астана',
  'Шымкент',
  'Караганда',
  'Актобе',
  'Тараз',
  'Павлодар',
  'Усть-Каменогорск',
  'Семей',
  'Костанай',
  'Атырау',
  'Кызылорда',
  'Уральск',
  'Петропавловск',
  'Актау',
  'Темиртау',
  'Туркестан',
  'Талдыкорган',
  'Экибастуз',
  'Кокшетау',
] as const;

// ---------- Materials ----------
export const MATERIALS = [
  'ДСП',
  'МДФ',
  'ЛДСП',
  'Массив дерева',
  'Шпон',
  'Фанера',
  'Пластик',
  'Стекло',
  'Металл',
  'Акрил',
  'Искусственный камень',
  'Натуральный камень',
  'Кожа',
  'Ткань',
  'Экокожа',
] as const;

// ---------- Styles ----------
export const STYLES = [
  'Современный',
  'Классический',
  'Минимализм',
  'Лофт',
  'Скандинавский',
  'Хай-тек',
  'Прованс',
  'Модерн',
  'Ар-деко',
  'Эклектика',
] as const;

// ---------- Order Statuses ----------
export const ORDER_STATUSES = {
  active: { label: 'Активный', color: '#38A169' },
  in_progress: { label: 'В работе', color: '#3182CE' },
  negotiation: { label: 'На согласовании', color: '#D69E2E' },
  completed: { label: 'Завершён', color: '#48BB78' },
  cancelled: { label: 'Отменён', color: '#E53E3E' },
  dispute: { label: 'Спор', color: '#9F7AEA' },
} as const;

// ---------- API ----------
export const API_BASE_URL = '/api';
export const ITEMS_PER_PAGE = 12;

// ---------- Validation ----------
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_IMAGES_COUNT: 10,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_TITLE_LENGTH: 100,
} as const;

// ---------- Statistics (Mock) ----------
export const PLATFORM_STATS = {
  masters: 2500,
  orders: 10000,
  cities: 50,
  satisfaction: 98,
} as const;
