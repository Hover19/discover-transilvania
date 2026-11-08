# discover-transilvania

Україномовний сайт турів з України до Трансильванії. Початковий Angular-проєкт, структура сайту ще не затверджена.

## Запуск

Node.js: версія з `.nvmrc`, npm. Залежності зафіксовано у `package-lock.json`.

```sh
npm ci
npm start
```

Локально: http://localhost:4200

```sh
npm run build
npm test -- --watch=false
npm run serve:ssr:discover-transilvania
```

Збірка: `dist/discover-transilvania`. Налаштовано routing, standalone components, strict TypeScript, SCSS, SSR із prerendering та українську локаль. Публічні маршрути за замовчуванням пререндеряться під час збірки.

Тестовий сайт має `noindex, nofollow`. Перед індексацією production це потрібно замінити, додати реальний canonical, sitemap та метадані кожного маршруту. SMTP та аналітику ще не підключено, сайт ще не задеплоєно.

Повний план: [WORK_PLAN.md](WORK_PLAN.md).
