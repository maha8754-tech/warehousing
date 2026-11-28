/** تنظیمات راهنما */
export const GUIDE_CONFIG = {
  defaultLang: 'en', // 'en' | 'fa'
  showVerifyBadges: true, // پیش از انتشار، پس از بازبینی متن‌ها false کنید
  version: 'MVP',
  // مسیر صفحه‌های واقعی؛ مقدار null دکمه‌ی «باز کردن صفحه» را پنهان می‌کند
  routes: { products: '/products', stock: '/stock', movements: '/movements' },
};

/** ترتیب تب‌ها. disabled یعنی در این نسخه خاموش است. */
export const TABS = [
  { id: 'start', icon: 'flag', views: ['overview', 'tour'] },
  { id: 'dashboard', icon: 'home', views: [], disabled: true },
  { id: 'products', icon: 'box', views: ['tour', 'howto', 'reference'] },
  { id: 'stock', icon: 'layers', views: ['tour', 'howto', 'reference'] },
  { id: 'movements', icon: 'swap', views: ['tour', 'howto', 'reference'] },
  { id: 'help', icon: 'help', views: ['faq', 'trouble', 'glossary'] },
];
