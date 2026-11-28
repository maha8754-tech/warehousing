# صفحه‌ی راهنمای کاربر (Next.js App Router)

## نصب
1. پوشه‌ی `user-guide` را در `app/` (یا `src/app/`) بگذارید. آدرس صفحه: `/user-guide`
2. پکیج تازه‌ای لازم نیست. صفحه داخل `layout.jsx` شما نمایش داده می‌شود و فقط بخش اصلی تغییر می‌کند.
3. آیتم سایدبار را اضافه کنید (کلاس‌ها را مثل بقیه‌ی آیتم‌ها بگذارید):

```jsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function UserGuideNavItem() {
  const active = usePathname().startsWith('/user-guide');
  return (
    <Link href="/user-guide" className={active ? 'nav-item active' : 'nav-item'} aria-current={active ? 'page' : undefined}>
      User Guide
    </Link>
  );
}
```

اگر نام پوشه را تغییر دهید، آدرس صفحه و `href` هم باید همان شود.

## تنظیمات: `guide.config.js`
- `routes`: مسیر واقعی صفحه‌های Products، Stock و Movements (مقدار فعلی حدسی است).
- `defaultLang`: زبان پیش‌فرض (`en`). انتخاب کاربر در مرورگر او ذخیره می‌شود.
- `showVerifyBadges`: پس از بازبینی متن‌ها `false` کنید.
- فعال کردن داشبورد در نسخه‌ی بعد: در `TABS` مقدار `disabled` را حذف کنید، `views: ['tour', 'howto', 'reference']` بگذارید، در `en.js` و `fa.js` برای `dashboard` متن‌های `lead`، `spots`، `tasks` و `reference` را بنویسید و نقشه‌ی آن را در `ScreenMap.jsx` اضافه کنید.

## ساختار
| فایل | کار |
|---|---|
| `page.jsx` | صفحه و عنوان آن |
| `components/UserGuide.jsx` | تب‌ها، زبان، جستجو، آدرس‌ها |
| `components/Views.jsx` | نماهای هر تب |
| `components/ScreenMap.jsx` | نقشه‌ی تعاملی صفحه‌ها |
| `content/en.js` و `content/fa.js` | متن‌ها (ساختار هر دو باید یکسان بماند) |
| `user-guide.module.css` | استایل محدود به همین صفحه |

زبان و راست‌چینی فقط روی محتوای راهنما اعمال می‌شود، نه سایدبار و سربرگ سایت.
آدرس مستقیم هر موضوع: `/user-guide#movements/howto`
