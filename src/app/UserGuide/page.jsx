'use client';

import { Fragment, useEffect, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import Link from 'next/link';

/* ───────────────────────── Settings ───────────────────────── */
const DEFAULT_LANG = 'en'; // 'en' | 'fa'
const ROUTES = { products: '/Products', stock: '/Stock', movements: '/Movements' };
const FA_FONT_CSS = 'https://cdn.jsdelivr.net/npm/vazirmatn@33.0.3/Vazirmatn-Variable-font-face.css';
const FA_FONT = { fontFamily: 'Vazirmatn, Tahoma, sans-serif' };

const TABS = [
  { id: 'start', icon: 'flag', views: ['tour', 'howto'] },
  { id: 'dashboard', icon: 'grid', views: [], disabled: true },
  { id: 'products', icon: 'tag', views: ['tour', 'howto', 'reference'] },
  { id: 'stock', icon: 'boxes', views: ['tour', 'howto', 'reference'] },
  { id: 'movements', icon: 'swap', views: ['tour', 'howto', 'reference'] },
  { id: 'help', icon: 'help', views: ['faq', 'glossary'] },
];
const ENABLED = TABS.filter((t) => !t.disabled);

/* ───────────────────────── Content ─────────────────────────
   [[name]] = on-screen control · spot: [title, text]   */
const EN = {
  dir: 'ltr',
  locale: 'en-US',
  ui: {
    title: 'User Guide', subtitle: 'Stock Pro · Inventory Management', search: 'Search the guide…', print: 'Print / PDF', soon: 'Soon',
    prev: 'Previous', next: 'Next', open: 'Open page', results: 'Results', clear: 'Clear',
    empty: 'No results. Try another word, such as “stock” or “transfer”.', hint: 'Select a number on the screen to learn what it does.',
    views: { tour: 'Screen tour', howto: 'How to', reference: 'Reference', faq: 'FAQ', glossary: 'Glossary' },
  },
  tabs: {
    start: {
      label: 'Getting started', lead: 'Define your products, follow their movements, and keep an eye on your stock levels.',
      spots: [
        ['Side menu', 'Switch between [[Products]], [[Stock]] and [[Movements]]. [[Dashboard]] arrives in the next version.'],
        ['Menu button', 'Collapses or expands the side menu.'],
        ['Page path', 'Shows where you are, for example [[Home / Stock]].'],
        ['Search', 'Find a product quickly.'],
        ['Notifications', 'Opens your system messages.'],
        ['Your account', 'Shows your name and role.'],
        ['Logout', 'Signs you out. Use it on shared computers.'],
      ],
      tasks: [
        { title: 'First-time setup', steps: ['Add your items in [[Products]].', 'Check the totals in [[Stock]].', 'Review the history in [[Movements]].'] },
        { title: 'Daily routine', steps: ['Open [[Stock]] and check [[Low Stock Alerts]].', 'Review incoming and outgoing goods in [[Movements]].', 'Sign out with [[Logout]] when you finish.'] },
      ],
    },
    dashboard: { label: 'Dashboard' },
    products: {
      label: 'Products', lead: 'The catalogue of your items, with code, category, quantity, price and status.',
      spots: [
        ['Add Product', '[[+ Add Product]] opens the form for a new item.'],
        ['Search', 'Type part of a name, code or category.'],
        ['Filters', '[[All Categories]] and [[All Status]] narrow the list.'],
        ['Product table', 'Name, code, category, stock, price and status of each item.'],
        ['Row actions', 'The [[⋮]] menu holds the actions for that row.'],
      ],
      tasks: [
        { title: 'Add a product', steps: ['Select [[+ Add Product]].', 'Enter the name, code, category and price.', 'Save the form.', 'Search for the code to confirm it was added.'], note: 'Keep every product code unique.' },
        { title: 'Edit or delete a product', steps: ['Find the product.', 'Open [[⋮]] on its row.', 'Choose the action and confirm.'], note: 'Avoid deleting a product that already has movements.' },
      ],
      reference: { title: 'Stock levels', head: ['Level', 'Meaning', 'What to do'], rows: [['Low Stock', 'Quantity is running out', 'Reorder or transfer soon'], ['Average Stock', 'Quantity is at a normal level', 'Keep monitoring'], ['High Stock', 'Quantity is more than usual', 'Hold new orders']] },
    },
    stock: {
      label: 'Stock', lead: 'Track and manage your current stock levels: key figures, warehouses, alerts and categories.',
      spots: [
        ['Total Stock Value', 'The money value of the stock you hold. The arrow and percentage show the change.'],
        ['Low Stock', 'Items whose quantity is running out, with a percentage. Reorder or transfer soon.'],
        ['Average Stock', 'Items at a normal level, with a percentage. Keep monitoring.'],
        ['High Stock', 'Items with more than the usual quantity, with a percentage. Hold new orders.'],
        ['Stock by Warehouse', 'Quantity and share for the main, east and west warehouses and [[Other]]. [[View All]] opens the full list.'],
        ['Low Stock Alerts', 'Compare [[Current Stock]] with [[Min. Stock]] for each product that needs attention. [[View All]] shows them all.'],
        ['Stock by Category', 'Quantity and share for [[Electronics]], [[Hardware]], [[Accessories]], [[Office Supplies]] and [[Others]].'],
      ],
      tasks: [
        { title: 'Check stock health', steps: ['Open [[Stock]] from the side menu.', 'Read the four cards at the top.', 'Check [[Low Stock Alerts]] for products that need action.'] },
        { title: 'Act on a low-stock alert', steps: ['Find the product in [[Low Stock Alerts]].', 'Compare [[Current Stock]] with [[Min. Stock]].', 'Check whether another warehouse has spare quantity.', 'Order the product or plan a transfer.', 'Check the arrival in [[Movements]].'] },
        { title: 'Compare warehouses', steps: ['Find [[Stock by Warehouse]].', 'Compare the quantities and shares.', 'Select [[View All]] for more detail.'] },
        { title: 'Review categories', steps: ['Go to [[Stock by Category]].', 'Compare each category’s quantity and share.', 'Use the result to plan your next purchases.'] },
        { title: 'Resolve a count difference', steps: ['Count the item again.', 'Review its records in [[Movements]].', 'Look for a missing or duplicated entry.', 'If the difference remains, report it to your administrator.'] },
      ],
      reference: { title: 'Stock levels', head: ['Level', 'Meaning', 'What to do'], rows: [['Low Stock', 'Quantity is running out', 'Reorder or transfer soon'], ['Average Stock', 'Quantity is at a normal level', 'Keep monitoring'], ['High Stock', 'Quantity is more than usual', 'Hold new orders']] },
    },
    movements: {
      label: 'Movements', lead: 'The history of everything that came in or went out: what, how many, where, who and why.',
      spots: [
        ['Date range', 'Sets the start and end date of the list.'],
        ['Filters', '[[All Types]], [[All Products]] and [[All Warehouses]].'],
        ['Search', 'Searches within the records.'],
        ['Movement table', 'Date, type, product, quantity, warehouse, user and notes.'],
      ],
      tasks: [
        { title: 'Check incoming goods', steps: ['Open [[Movements]] from the side menu.', 'Set the date range.', 'Choose [[In]] in the type filter.', 'Check the product, quantity and warehouse.'] },
        { title: 'Check outgoing goods', steps: ['Set the date range.', 'Choose [[Out]] in the type filter.', 'Check the quantity, warehouse and notes.'] },
        { title: 'Find a record', steps: ['Set the date range.', 'Choose a product or warehouse.', 'Or type in the search box.'] },
      ],
      reference: { title: 'Movement types', head: ['Type', 'Effect on stock', 'Typical note'], rows: [['In', 'Increases', 'Purchase'], ['Out', 'Decreases', 'Sale, Transfer']] },
    },
    help: {
      label: 'Help', lead: 'Quick answers before you contact support.',
      faq: [
        ['I cannot find a product.', 'Reset the filters, clear the search box and search again by code.'],
        ['My movement is not in the list.', 'Check the date range, warehouse and type. A filter may be hiding it.'],
        ['Stock does not match the physical count.', 'Open the Stock tab and follow “Resolve a count difference”.'],
        ['Where is the Dashboard?', 'It arrives in the next version.'],
        ['What should I send when reporting an error?', 'The page name, time, product code and a screenshot.'],
      ],
      glossary: { title: 'Glossary', head: ['Term', 'Meaning'], rows: [['Product', 'An item you keep and track'], ['Stock', 'Quantity currently available'], ['Stock value', 'Money value of the stock'], ['Warehouse', 'A place where goods are kept'], ['Category', 'A group of similar products'], ['Movement', 'A recorded change in quantity'], ['Transfer', 'Moving goods between warehouses']] },
    },
  },
};

const FA = {
  dir: 'rtl',
  locale: 'fa-IR',
  ui: {
    title: 'راهنمای کاربر', subtitle: 'Stock Pro · مدیریت موجودی انبار', search: 'جستجو در راهنما…', print: 'چاپ / PDF', soon: 'به‌زودی',
    prev: 'قبلی', next: 'بعدی', open: 'رفتن به صفحه', results: 'نتایج', clear: 'پاک کردن',
    empty: 'نتیجه‌ای پیدا نشد. واژه‌ی دیگری مثل «موجودی» یا «انتقال» را امتحان کنید.', hint: 'برای دیدن کاربرد هر قسمت، شماره‌ی آن را انتخاب کنید.',
    views: { tour: 'آشنایی با صفحه', howto: 'آموزش گام‌به‌گام', reference: 'مرجع', faq: 'پرسش‌های متداول', glossary: 'واژه‌نامه' },
  },
  tabs: {
    start: {
      label: 'شروع کار', lead: 'کالاها را تعریف کنید، گردش آن‌ها را دنبال کنید و سطح موجودی را زیر نظر داشته باشید.',
      spots: [
        ['منوی کناری', 'جابه‌جایی بین [[Products]]، [[Stock]] و [[Movements]]. بخش [[Dashboard]] در نسخه‌ی بعد اضافه می‌شود.'],
        ['دکمه‌ی منو', 'منوی کناری را جمع یا باز می‌کند.'],
        ['مسیر صفحه', 'جای فعلی شما را نشان می‌دهد، مثلاً [[Home / Stock]].'],
        ['جستجو', 'کالا را سریع پیدا کنید.'],
        ['اعلان‌ها', 'پیام‌های سامانه را باز می‌کند.'],
        ['حساب کاربری', 'نام و نقش شما را نشان می‌دهد.'],
        ['خروج', 'از حساب خارج می‌شوید. روی رایانه‌ی مشترک حتماً استفاده کنید.'],
      ],
      tasks: [
        { title: 'راه‌اندازی اولیه', steps: ['کالاها را در [[Products]] اضافه کنید.', 'جمع‌ها را در [[Stock]] کنترل کنید.', 'تاریخچه را در [[Movements]] مرور کنید.'] },
        { title: 'کار روزانه', steps: ['صفحه‌ی [[Stock]] و بخش [[Low Stock Alerts]] را ببینید.', 'ورود و خروج کالا را در [[Movements]] بررسی کنید.', 'در پایان کار با [[Logout]] خارج شوید.'] },
      ],
    },
    dashboard: { label: 'داشبورد' },
    products: {
      label: 'محصولات', lead: 'فهرست کالاها با کد، دسته، تعداد، قیمت و وضعیت.',
      spots: [
        ['افزودن کالا', '[[+ Add Product]] فرم کالای جدید را باز می‌کند.'],
        ['جستجو', 'بخشی از نام، کد یا دسته‌بندی را بنویسید.'],
        ['فیلترها', '[[All Categories]] و [[All Status]] فهرست را محدود می‌کنند.'],
        ['جدول کالاها', 'نام، کد، دسته، موجودی، قیمت و وضعیت هر کالا.'],
        ['عملیات ردیف', 'منوی [[⋮]] عملیات همان ردیف را دارد.'],
      ],
      tasks: [
        { title: 'افزودن کالا', steps: ['[[+ Add Product]] را انتخاب کنید.', 'نام، کد، دسته‌بندی و قیمت را وارد کنید.', 'فرم را ذخیره کنید.', 'برای اطمینان، کد را جستجو کنید.'], note: 'کد هر کالا باید یکتا باشد.' },
        { title: 'ویرایش یا حذف کالا', steps: ['کالا را پیدا کنید.', 'منوی [[⋮]] ردیف آن را باز کنید.', 'عملیات را انتخاب و تأیید کنید.'], note: 'کالایی را که گردش ثبت‌شده دارد حذف نکنید.' },
      ],
      reference: { title: 'سطح‌های موجودی', head: ['سطح', 'معنی', 'اقدام'], rows: [['Low Stock', 'موجودی کم و رو به اتمام است', 'به‌زودی سفارش دهید یا انتقال دهید'], ['Average Stock', 'موجودی در حد معمول است', 'روند را زیر نظر داشته باشید'], ['High Stock', 'موجودی بیشتر از حد معمول است', 'فعلاً سفارش جدید ندهید']] },
    },
    stock: {
      label: 'موجودی', lead: 'سطح موجودی را پیگیری و مدیریت کنید: شاخص‌ها، انبارها، هشدارها و دسته‌ها.',
      spots: [
        ['ارزش کل موجودی', 'ارزش پولی کالاهای موجود. فلش و درصد، تغییر را نشان می‌دهند.'],
        ['Low Stock', 'اقلامی که موجودی آن‌ها رو به اتمام است، همراه درصد. به‌زودی سفارش دهید یا انتقال دهید.'],
        ['Average Stock', 'اقلامی که موجودی معمول دارند، همراه درصد. روند را زیر نظر داشته باشید.'],
        ['High Stock', 'اقلامی که موجودی بیشتر از معمول دارند، همراه درصد. فعلاً سفارش جدید ندهید.'],
        ['موجودی هر انبار', 'تعداد و سهم انبارهای اصلی، شرق، غرب و [[Other]]. [[View All]] فهرست کامل را باز می‌کند.'],
        ['هشدار کمبود', 'برای هر کالای نیازمند رسیدگی، [[Current Stock]] را با [[Min. Stock]] مقایسه کنید. [[View All]] همه را نشان می‌دهد.'],
        ['موجودی هر دسته', 'تعداد و سهم [[Electronics]]، [[Hardware]]، [[Accessories]]، [[Office Supplies]] و [[Others]].'],
      ],
      tasks: [
        { title: 'بررسی وضعیت موجودی', steps: ['از منوی کناری [[Stock]] را باز کنید.', 'چهار کارت بالای صفحه را ببینید.', 'کالاهای نیازمند اقدام را در [[Low Stock Alerts]] بررسی کنید.'] },
        { title: 'رسیدگی به هشدار کمبود', steps: ['کالا را در [[Low Stock Alerts]] پیدا کنید.', '[[Current Stock]] را با [[Min. Stock]] مقایسه کنید.', 'بررسی کنید انبار دیگری موجودی مازاد دارد یا نه.', 'کالا را سفارش دهید یا انتقال را برنامه‌ریزی کنید.', 'رسیدن کالا را در [[Movements]] کنترل کنید.'] },
        { title: 'مقایسه‌ی انبارها', steps: ['بخش [[Stock by Warehouse]] را پیدا کنید.', 'تعداد و سهم انبارها را مقایسه کنید.', 'برای جزئیات [[View All]] را انتخاب کنید.'] },
        { title: 'بررسی دسته‌ها', steps: ['به بخش [[Stock by Category]] بروید.', 'تعداد و سهم هر دسته را مقایسه کنید.', 'خرید بعدی را بر اساس آن برنامه‌ریزی کنید.'] },
        { title: 'رفع مغایرت شمارش', steps: ['کالا را دوباره بشمارید.', 'سوابق آن را در [[Movements]] مرور کنید.', 'ثبت جاافتاده یا تکراری را پیدا کنید.', 'اگر اختلاف باقی ماند، به مدیر سیستم گزارش دهید.'] },
      ],
      reference: { title: 'سطح‌های موجودی', head: ['سطح', 'معنی', 'اقدام'], rows: [['Low Stock', 'موجودی کم و رو به اتمام است', 'به‌زودی سفارش دهید یا انتقال دهید'], ['Average Stock', 'موجودی در حد معمول است', 'روند را زیر نظر داشته باشید'], ['High Stock', 'موجودی بیشتر از حد معمول است', 'فعلاً سفارش جدید ندهید']] },
    },
    movements: {
      label: 'گردش کالا', lead: 'تاریخچه‌ی ورود و خروج‌ها: چه چیزی، چه مقدار، کجا، چه کسی و چرا.',
      spots: [
        ['بازه‌ی تاریخ', 'تاریخ شروع و پایان فهرست را تعیین می‌کند.'],
        ['فیلترها', '[[All Types]]، [[All Products]] و [[All Warehouses]].'],
        ['جستجو', 'در رکوردها جستجو می‌کند.'],
        ['جدول گردش', 'تاریخ، نوع، کالا، تعداد، انبار، کاربر و توضیحات.'],
      ],
      tasks: [
        { title: 'بررسی ورود کالا', steps: ['از منوی کناری [[Movements]] را باز کنید.', 'بازه‌ی تاریخ را تنظیم کنید.', 'در فیلتر نوع، [[In]] را انتخاب کنید.', 'کالا، تعداد و انبار را بررسی کنید.'] },
        { title: 'بررسی خروج کالا', steps: ['بازه‌ی تاریخ را تنظیم کنید.', 'در فیلتر نوع، [[Out]] را انتخاب کنید.', 'تعداد، انبار و توضیحات را بررسی کنید.'] },
        { title: 'پیدا کردن رکورد', steps: ['بازه‌ی تاریخ را تنظیم کنید.', 'کالا یا انبار را انتخاب کنید.', 'یا در کادر جستجو بنویسید.'] },
      ],
      reference: { title: 'انواع گردش', head: ['نوع', 'اثر بر موجودی', 'توضیح رایج'], rows: [['In', 'افزایش', 'خرید'], ['Out', 'کاهش', 'فروش، انتقال']] },
    },
    help: {
      label: 'پشتیبانی', lead: 'پاسخ‌های سریع پیش از تماس با پشتیبانی.',
      faq: [
        ['کالایی را پیدا نمی‌کنم.', 'فیلترها را بازنشانی و کادر جستجو را پاک کنید، سپس با کد جستجو کنید.'],
        ['گردش ثبت‌شده در فهرست نیست.', 'بازه‌ی تاریخ، انبار و نوع را بررسی کنید. شاید فیلتری آن را پنهان کرده باشد.'],
        ['موجودی با شمارش فیزیکی نمی‌خواند.', 'در تب موجودی، مراحل «رفع مغایرت شمارش» را دنبال کنید.'],
        ['داشبورد کجاست؟', 'در نسخه‌ی بعد اضافه می‌شود.'],
        ['برای گزارش خطا چه بفرستم؟', 'نام صفحه، زمان، کد کالا و تصویر صفحه.'],
      ],
      glossary: { title: 'واژه‌نامه', head: ['اصطلاح', 'معنی'], rows: [['محصول (Product)', 'کالایی که نگهداری و پیگیری می‌شود'], ['موجودی (Stock)', 'تعداد در دسترس'], ['ارزش موجودی', 'ارزش پولی کالاهای موجود'], ['انبار (Warehouse)', 'محل نگهداری کالا'], ['دسته (Category)', 'گروهی از کالاهای مشابه'], ['گردش (Movement)', 'تغییر ثبت‌شده در تعداد'], ['انتقال (Transfer)', 'جابه‌جایی کالا بین انبارها']] },
    },
  },
};

const CONTENT = { en: EN, fa: FA };

/* ───────────────────────── Helpers ───────────────────────── */
const normalize = (s) =>
  s.toLowerCase().replace(/\[\[|\]\]/g, '').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[‌\s]+/g, ' ').trim();

function searchGuide(content, query) {
  const words = normalize(query).split(' ').filter(Boolean);
  const all = ENABLED.flatMap(({ id }) => {
    const c = content.tabs[id];
    const table = (view) => (c[view] ? [{ id, view, item: 0, title: c[view].title, text: c[view].rows.flat().join(' · ') }] : []);
    return [
      ...(c.spots || []).map(([title, text], item) => ({ id, view: 'tour', item, title, text })),
      ...(c.tasks || []).map((t, item) => ({ id, view: 'howto', item, title: t.title, text: [...t.steps, t.note || ''].join(' ') })),
      ...(c.faq || []).map(([title, text], item) => ({ id, view: 'faq', item, title, text })),
      ...table('reference'),
      ...table('glossary'),
    ];
  });
  const score = (r) => words.filter((w) => normalize(r.title).includes(w)).length;
  return all
    .filter((r) => words.every((w) => normalize(`${content.tabs[r.id].label} ${r.title} ${r.text}`).includes(w)))
    .sort((a, b) => score(b) - score(a));
}

const ICONS = {
  flag: 'M5 21V4m0 1h11l-2 4 2 4H5', grid: 'M4 4h6v8H4zM14 4h6v4h-6zM14 12h6v8h-6zM4 16h6v4H4z',
  tag: 'M3 12V4h8l10 10-7 7zM7.5 8h.01', boxes: 'M12 3l4 2.3v4.4L12 12 8 9.7V5.3zM8 12l4 2.3v4.4L8 21l-4-2.3v-4.4zM16 12l4 2.3v4.4L16 21l-4-2.3v-4.4z',
  swap: 'M4 8h15l-4-4M20 16H5l4 4', help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.3M12 17h.01',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4', print: 'M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z',
};

function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Rich({ text }) {
  return text.split(/(\[\[.+?\]\])/).map((part, i) =>
    part.startsWith('[[') ? (
      <bdi key={i} className="mx-0.5 inline-block rounded-md border border-blue-100 bg-blue-50 px-1.5 text-[0.88em] font-semibold text-slate-800">{part.slice(2, -2)}</bdi>
    ) : (part),
  );
}

/* ───────────────────────── Screen maps ───────────────────────── */
const card = 'rounded-xl bg-white p-2 shadow-sm';

function Bars({ n }) {
  return <div className="mt-1">{Array.from({ length: n }, (_, i) => <div key={i} className="my-2 h-1.5 rounded bg-blue-50" />)}</div>;
}

function ScreenMap({ screen, active, onSelect, spots, locale }) {
  // تابع ساده است (نه کامپوننت) تا فوکوس دکمه‌ها با هر انتخاب حفظ شود
  const spot = (n, children, className = card) => (
    <button type="button" onClick={() => onSelect(n - 1)} aria-pressed={active === n - 1} aria-label={`${n}. ${spots[n - 1][0]}`}
      className={`cursor-pointer relative block min-w-0 text-left outline-offset-2 transition ${className} ${active === n - 1 ? 'ring-4 ring-orange-400' : 'ring-1 ring-blue-300 hover:ring-2'}`}>
      <span className={`absolute -right-1.5 -top-2 z-10 grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold text-white ${active === n - 1 ? 'bg-orange-500' : 'bg-blue-600'}`}>
        {n.toLocaleString(locale)}
      </span>
      {children}
    </button>
  );

  const current = screen === 'start' ? 'Stock' : { products: 'Products', stock: 'Stock', movements: 'Movements' }[screen];
  const menu = (
    <>
      <b className="mb-3 block font-black tracking-wide text-slate-700">STOCK PRO</b>
      {['Dashboard', 'Products', 'Stock', 'Movements'].map((m) => (
        <span key={m} className={`mb-1 block rounded-md px-2 py-1.5 ${m === current ? 'bg-blue-200 font-bold text-blue-700' : 'text-slate-700'} ${m === 'Dashboard' ? 'opacity-40' : ''}`}>{m}</span>
      ))}
    </>
  );
  const side = 'w-16 shrink-0 rounded-xl bg-slate-200 p-1.5 text-[9px] sm:w-24 sm:p-2 sm:text-[11px]';
  const heading = (title, button) => (
    <div className="flex items-center justify-between gap-2">
      <b className="text-sm text-slate-900">{title}</b>
      {button && spot(1, button, 'rounded-lg bg-blue-600 px-3 py-1.5 font-bold text-white')}
    </div>
  );

  let body;
  if (screen === 'start') {
    body = (
      <>
        <div className="flex flex-wrap items-stretch gap-3">
          {spot(2, '☰')}
          {spot(3, <><b className="block text-slate-900">Stock</b>Home / Stock</>)}
          {spot(4, 'Search Products…', `${card} flex-1 basis-24`)}
          {spot(5, '🔔')}
          {spot(6, 'Admin ▾')}
        </div>
        <div className="grid flex-1 place-items-center rounded-xl border border-dashed border-blue-300 py-16 text-slate-500">Page content</div>
      </>
    );
  } else if (screen === 'stock') {
    body = (
      <>
        {heading('Stock')}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[['Total Stock Value', '$482,320', '↑ 8%', 'text-green-600'], ['Low Stock', '85', '7%', 'text-amber-500'], ['Average Stock', '95', '8%', 'text-green-600'], ['High Stock', '1200', '2%', 'text-red-600']].map(([t, v, p, color], i) => (
            <div key={t} className="grid">{spot(i + 1, <><span className="block text-slate-500">{t}</span><b className="block text-sm text-slate-900">{v}</b><span className={color}>{p}</span></>)}</div>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {spot(5, <><b className="text-slate-900">Stock by Warehouse</b>
            {[['Main · 32,450', '67%', 'w-[67%] bg-blue-500'], ['East · 8,320', '17%', 'w-[17%] bg-teal-500'], ['West · 5,550', '11%', 'w-[11%] bg-violet-500'], ['Other · 1,000', '5%', 'w-[5%] bg-slate-400']].map(([n, p, bar]) => (
              <span key={n} className="mt-2 block"><span className="flex justify-between text-slate-600"><span>{n}</span><span>{p}</span></span><span className="mt-1 block h-1.5 rounded bg-slate-100"><span className={`block h-full rounded ${bar}`} /></span></span>
            ))}</>)}
          {spot(6, <><b className="text-slate-900">Low Stock Alerts</b><span className="mt-2 grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-3 gap-y-1.5">
              <span>Product</span><span>Current</span><span>Min.</span>
              {[['Office Chair', 5, 10], ['External HDD 1TB', 2, 5], ['Printer HP', 7, 10], ['Monitor 24"', 3, 10], ['Webcam HD', 18, 20]].map(([name, now, min]) => (
                <Fragment key={name}><span className="truncate text-slate-700">{name}</span><b className="text-center text-red-600">{now}</b><span className="text-center">{min}</span></Fragment>
              ))}
            </span></>)}
        </div>
        {spot(7, <><b className="text-slate-900">Stock by Category</b>
          <span className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {[['Electronics', '32%', 'bg-blue-500'], ['Hardware', '24%', 'bg-teal-500'], ['Accessories', '18%', 'bg-orange-500'], ['Office', '15%', 'bg-violet-500'], ['Others', '11%', 'bg-slate-400']].map(([n, p, dot]) => (
              <span key={n} className="rounded-lg border border-slate-100 p-1.5"><span className={`mb-1 block h-1 w-6 rounded ${dot}`} /><span className="block truncate text-slate-600">{n}</span><b className="text-slate-900">{p}</b></span>
            ))}
          </span></>)}
      </>
    );
  } else if (screen === 'products') {
    body = (
      <>
        {heading('Products', '+ Add Product')}
        <div className="flex flex-wrap gap-3">{spot(2, 'Search by name, code…', `${card} flex-1`)}{spot(3, 'Category ▾  Status ▾')}</div>
        <div className="flex gap-3">
          {spot(4, <>Product · Code · Category · Stock · Price · Status<Bars n={5} /></>, `${card} flex-1`)}
          {spot(5, <span className="block text-center leading-5">⋮<br />⋮<br />⋮<br />⋮<br />⋮</span>, `${card} w-9`)}
        </div>
      </>
    );
  } else {
    body = (
      <>
        {heading('Movements')}
        <div className="flex flex-wrap gap-3">{spot(1, 'From → To')}{spot(2, 'Type ▾ Product ▾ Warehouse ▾', `${card} flex-1`)}{spot(3, 'Search…')}</div>
        {spot(4, <>Date · Type · Product · Qty · Warehouse · User · Notes<Bars n={6} /></>, `${card} w-full`)}
      </>
    );
  }

  return (
    <div dir="ltr" lang="en" className="flex min-w-0 gap-3 rounded-2xl bg-white p-2 font-sans text-[10px] leading-normal text-slate-500 shadow-sm sm:p-3 sm:text-[11px]">
      {screen === 'start' ? (
        <div className="flex shrink-0 flex-col gap-3">
          {spot(1, menu, `${side} flex-1`)}
          {spot(7, 'Logout', side)}
        </div>
      ) : (<div className={`hidden sm:block ${side}`}>{menu}</div>)}
      <div className="flex min-w-0 flex-1 flex-col gap-3 rounded-xl bg-blue-100 p-2 sm:p-3">{body}</div>
    </div>
  );
}

/* ───────────────────────── Views ───────────────────────── */
const panel = 'min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-5';
const pill = 'cursor-pointer disabled:cursor-not-allowed rounded-lg bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700 disabled:opacity-40';

function Tour({ screen, spots, active, onSelect, content }) {
  const { ui, locale } = content;
  const [title, text] = spots[active];
  return (
    <div className="grid items-stretch gap-3 xl:grid-cols-[minmax(0,1fr)_18rem]">
      {/* در موبایل توضیح بالای نقشه می‌آید تا بدون اسکرول دیده شود */}
      <div className="xl:order-2">
        <div className={`${panel} flex h-full flex-col gap-3`}>
          <p className="text-xs text-slate-500">{ui.hint}</p>
          <div aria-live="polite" className="min-h-[7rem]">
            <h3 className="font-bold">
              <span className="me-2 inline-grid h-8 w-8 place-items-center rounded-full bg-orange-500 text-sm text-white">{(active + 1).toLocaleString(locale)}</span>
              {title}
            </h3>
            <p className="mt-2 text-slate-600"><Rich text={text} /></p>
          </div>
          <div className="mt-auto flex items-center justify-between gap-2">
            <button type="button" className={pill} disabled={active === 0} onClick={() => onSelect(active - 1)}>{ui.prev}</button>
            <span className="text-sm text-slate-500">{(active + 1).toLocaleString(locale)} / {spots.length.toLocaleString(locale)}</span>
            <button type="button" className={pill} disabled={active === spots.length - 1} onClick={() => onSelect(active + 1)}>{ui.next}</button>
          </div>
        </div>
      </div>
      <ScreenMap screen={screen} spots={spots} active={active} onSelect={onSelect} locale={locale} />
    </div>
  );
}

function Task({ task, content }) {
  return (
    <div className={panel}>
      <h3 className="mb-3 font-bold">{task.title}</h3>
      <ol className="space-y-2">
        {task.steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">{(i + 1).toLocaleString(content.locale)}</span>
            <span className="min-w-0"><Rich text={step} /></span>
          </li>
        ))}
      </ol>
      {task.note && <p className="mt-3 rounded-lg border-s-4 border-amber-500 bg-amber-50 px-4 py-2"><Rich text={task.note} /></p>}
    </div>
  );
}

function HowTo({ tasks, active, onSelect, content }) {
  return (
    <div className="grid items-start gap-3 md:grid-cols-[15rem_minmax(0,1fr)]">
      <ul className="flex flex-wrap gap-2 md:flex-col">
        {tasks.map((t, i) => (
          <li key={t.title}>
            <button type="button" aria-pressed={i === active} onClick={() => onSelect(i)}
              className={`cursor-pointer w-full rounded-xl border px-4 py-2 text-start text-sm font-semibold md:py-2.5 ${i === active ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-transparent bg-white shadow-sm hover:border-blue-300'}`}>
              {t.title}
            </button>
          </li>
        ))}
      </ul>
      <Task task={tasks[active]} content={content} />
    </div>
  );
}

function Table({ data }) {
  return (
    <div className={panel}>
      <h3 className="mb-3 font-bold">{data.title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-start text-sm">
          <thead><tr>{data.head.map((h) => <th key={h} scope="col" className="bg-blue-50 px-3 py-2 text-start text-xs text-slate-500">{h}</th>)}</tr></thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row[0]} className="border-b border-slate-100 last:border-0">
                {row.map((cell, i) => <td key={i} className={`px-3 py-2 align-top ${i === 0 ? 'font-semibold' : 'text-slate-600'}`}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Faq({ items, active, onSelect, openAll }) {
  return (
    <div className={`${panel} divide-y divide-slate-100 !py-1`}>
      {items.map(([q, a], i) => {
        const open = openAll || active === i;
        return (
          <div key={q}>
            <button type="button" aria-expanded={open} onClick={() => onSelect(open ? -1 : i)} className="cursor-pointer flex w-full justify-between gap-3 py-3 text-start font-bold">
              <span>{q}</span><span aria-hidden="true">{open ? '−' : '+'}</span>
            </button>
            {open && <p className="pb-3 text-slate-600">{a}</p>}
          </div>
        );
      })}
    </div>
  );
}

/* کل راهنما برای چاپ، مستقیم در body تا سایدبار و سربرگ سایت چاپ نشوند */
function PrintDocument({ content, lang }) {
  return createPortal(
    <div data-guide-print="" dir={content.dir} lang={lang} style={lang === 'fa' ? FA_FONT : undefined} className="hidden bg-white text-xs leading-6 text-slate-900">
      <style>{`@media print { html, body { background:#fff !important; height:auto !important; overflow:visible !important } body > :not([data-guide-print]) { display:none !important } [data-guide-print] { display:block !important; -webkit-print-color-adjust:exact; print-color-adjust:exact } }`}</style>
      <h1 className="mb-3 text-2xl font-bold">{content.ui.title}</h1>
      {ENABLED.map(({ id }) => {
        const c = content.tabs[id];
        return (
          <section key={id} className="mb-6 space-y-3">
            <h2 className="break-after-avoid text-lg font-bold text-blue-700">{c.label}</h2>
            <p>{c.lead}</p>
            {c.spots && <ol className="list-decimal ps-5">{c.spots.map(([t, d]) => <li key={t}><b>{t}: </b><Rich text={d} /></li>)}</ol>}
            {c.tasks?.map((t) => <div key={t.title} className="break-inside-avoid"><Task task={t} content={content} /></div>)}
            {c.faq && <Faq items={c.faq} openAll onSelect={() => {}} />}
            {c.reference && <Table data={c.reference} />}
            {c.glossary && <Table data={c.glossary} />}
          </section>
        );
      })}
    </div>,
    document.body,
  );
}

/* ───────────────────────── Page ───────────────────────── */
export default function UserGuide() {
  const [lang, setLang] = useState(DEFAULT_LANG);
  const [place, setPlace] = useState({ id: 'start', view: 'tour', item: 0 });
  const [query, setQuery] = useState('');
  const [printing, setPrinting] = useState(false);

  const content = CONTENT[lang];
  const { ui } = content;
  const tab = TABS.find((t) => t.id === place.id);
  const page = content.tabs[tab.id];
  const results = query.trim() ? searchGuide(content, query) : null;
  const position = ENABLED.indexOf(tab);
  const previous = ENABLED[position - 1];
  const following = ENABLED[position + 1];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('stockpro.guide.lang');
      if (saved === 'en' || saved === 'fa') setLang(saved);
    } catch {}
    // لینک مستقیم، مثل ‎/user-guide#stock/howto
    const readHash = () => {
      const [id, view] = window.location.hash.slice(1).split('/');
      const t = ENABLED.find((x) => x.id === id);
      if (t) setPlace({ id, view: t.views.includes(view) ? view : t.views[0], item: 0 });
    };
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    readHash();
    window.addEventListener('hashchange', readHash);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('hashchange', readHash);
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  function go(id, view, item = 0) {
    const next = view || TABS.find((t) => t.id === id).views[0];
    setPlace({ id, view: next, item });
    setQuery('');
    window.history.replaceState(null, '', `#${id}/${next}`);
  }

  function changeLang(next) {
    setLang(next);
    try { localStorage.setItem('stockpro.guide.lang', next); } catch {}
  }

  const setItem = (item) => setPlace((p) => ({ ...p, item }));

  return (
    <div dir={content.dir} lang={lang} style={lang === 'fa' ? FA_FONT : undefined}
      className="min-h-full w-full min-w-0 bg-blue-100 p-3 text-start text-[15px] leading-7 text-slate-900 sm:p-5">
      <link rel="stylesheet" href={FA_FONT_CSS} />

      <header className="mb-4 flex flex-wrap items-center gap-3">
        <div className="me-auto">
          <h1 className="text-2xl font-bold">{ui.title}</h1>
          <p className="text-sm text-slate-500">{ui.subtitle}</p>
        </div>
        <div role="group" aria-label="Language" className="flex rounded-xl bg-white p-1 shadow-sm">
          {[['en', 'EN'], ['fa', 'فارسی']].map(([code, label]) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => changeLang(code)} style={code === 'fa' ? FA_FONT : undefined}
              className={`cursor-pointer rounded-lg px-3 py-1 text-sm font-bold ${lang === code ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => window.print()} aria-label={ui.print} className="cursor-pointer flex items-center gap-2 rounded-xl bg-blue-600 p-2 text-sm font-semibold text-white sm:px-4">
          <Icon name="print" /><span className="hidden sm:inline">{ui.print}</span>
        </button>
        <label className="order-last flex w-full items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-400 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 lg:order-none lg:w-72">
          <Icon name="search" />
          <input type="search" value={query} placeholder={ui.search} aria-label={ui.search} onChange={(e) => setQuery(e.target.value)}
            className="[&::-webkit-search-cancel-button]:cursor-pointer w-full min-w-0 border-0 bg-transparent p-0 text-sm text-slate-900 outline-none focus:ring-0" />
        </label>
      </header>

      <nav className="grid grid-cols-3 gap-1 rounded-2xl bg-white p-1.5 shadow-sm lg:grid-cols-6">
        {TABS.map((t) => {
          const selected = !results && t.id === tab.id;
          return (
            <button key={t.id} type="button" disabled={t.disabled} aria-current={selected ? 'page' : undefined} onClick={() => go(t.id)}
              className={`cursor-pointer flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-center text-xs font-semibold leading-5 sm:flex-row sm:gap-2 sm:text-sm ${selected ? 'bg-blue-600 text-white' : 'text-slate-600 enabled:hover:bg-blue-50'} disabled:cursor-not-allowed disabled:opacity-50`}>
              <Icon name={t.icon} />
              <span>{content.tabs[t.id].label}</span>
              {t.disabled && <small className="rounded-full bg-slate-100 px-1.5 text-[10px]">{ui.soon}</small>}
            </button>
          );
        })}
      </nav>

      <div className="mt-4 space-y-3">
        {results ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-bold" aria-live="polite">{ui.results}: {results.length.toLocaleString(content.locale)}</h2>
              <button type="button" className={pill} onClick={() => setQuery('')}>{ui.clear}</button>
            </div>
            {results.length === 0 && <p>{ui.empty}</p>}
            {results.map((r) => (
              <button key={`${r.id}-${r.view}-${r.title}`} type="button" onClick={() => go(r.id, r.view, r.item)} className="cursor-pointer block w-full rounded-xl bg-white px-4 py-3 text-start shadow-sm hover:ring-2 hover:ring-blue-400">
                <small className="block text-blue-600">{content.tabs[r.id].label} › {ui.views[r.view]}</small>
                <b className="block">{r.title}</b>
                <span className="block truncate text-sm text-slate-500">{r.text.replace(/\[\[|\]\]/g, '')}</span>
              </button>
            ))}
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-slate-600">{page.lead}</p>
              {ROUTES[tab.id] && <Link href={ROUTES[tab.id]} className="cursor-pointer rounded-lg bg-white px-3 py-1 text-sm font-semibold text-blue-700 shadow-sm">{ui.open}: {page.label}</Link>}
            </div>
            <div className="flex flex-wrap gap-2">
              {tab.views.map((v) => (
                <button key={v} type="button" aria-pressed={v === place.view} onClick={() => go(tab.id, v)}
                  className={`cursor-pointer rounded-full px-4 py-1 text-sm font-semibold ${v === place.view ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 shadow-sm'}`}>
                  {ui.views[v]}
                </button>
              ))}
            </div>

            {place.view === 'tour' && <Tour screen={tab.id} spots={page.spots} active={place.item} onSelect={setItem} content={content} />}
            {place.view === 'howto' && <HowTo tasks={page.tasks} active={place.item} onSelect={setItem} content={content} />}
            {place.view === 'faq' && <Faq items={page.faq} active={place.item} onSelect={setItem} />}
            {(place.view === 'reference' || place.view === 'glossary') && <Table data={page[place.view]} />}

            <div className="flex justify-between gap-3 pt-1">
              {previous ? (
                <button type="button" onClick={() => go(previous.id)} className="cursor-pointer rounded-xl bg-white px-4 py-1.5 text-start text-sm font-bold shadow-sm">
                  <small className="block font-normal text-slate-500">{ui.prev}</small>{content.tabs[previous.id].label}
                </button>
              ) : <span />}
              {following && (
                <button type="button" onClick={() => go(following.id)} className="cursor-pointer rounded-xl bg-white px-4 py-1.5 text-end text-sm font-bold shadow-sm">
                  <small className="block font-normal text-slate-500">{ui.next}</small>{content.tabs[following.id].label}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {printing && <PrintDocument content={content} lang={lang} />}
    </div>
  );
}
