# 08-zustand

Фінальна версія NoteHub на Next.js (App Router):

- SEO-метадані та Open Graph для всіх основних сторінок (`metadata` / `generateMetadata`);
- глобальний шрифт Roboto через `next/font/google`;
- окрема сторінка створення нотатки `/notes/action/create`;
- автоматичне збереження чернетки нотатки в Zustand з `persist` (localStorage);
- фільтрація за тегами (паралельні маршрути), перегляд нотатки в модальному вікні (перехоплення маршрутів), сторінка 404.

Стек: Next.js, TypeScript, TanStack Query, Zustand, axios, Yup, React Paginate, use-debounce, CSS Modules.

## Запуск

1. `npm install`
2. Створіть файл `.env`:
   ```
   NEXT_PUBLIC_NOTEHUB_TOKEN=ваш_токен
   NEXT_PUBLIC_SITE_URL=https://адреса-сайту.vercel.app
   ```
3. `npm run dev`
