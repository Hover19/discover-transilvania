import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { tours } from './tours';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, title: 'Тури до Трансильванії з України | Відкрий Трансильванію', data: { description: 'Відкрийте Трансильванію: замок Бран, Брашов та Сігішоара. Знайомтеся з краєм і плануйте подорож з України.' } },
  { path: 'tours', loadComponent: () => import('./pages/tours').then(m => m.Tours), title: 'Наші тури | Відкрий Трансильванію', data: { description: 'Тури до Румунії: замки Трансильванії, SPA-відпочинок, гастротури та зимові пригоди з Аліною Дончевською.' } },
  ...tours.map(tour => ({ path: `tours/${tour.slug}`, loadComponent: () => import('./pages/tour-detail').then(m => m.TourDetail), title: `${tour.title} | Відкрий Трансильванію`, data: { tour, description: tour.summary } })),
  { path: 'guides', loadComponent: () => import('./pages/placeholder').then(m => m.Placeholder), title: 'Наші екскурсоводи | Відкрий Трансильванію', data: { description: 'Познайомтеся з людьми, які допоможуть відкрити історії та місця Трансильванії.', eyebrow: 'Люди, які відкривають місця', heading: 'Наші екскурсоводи', symbol: '✳', emptyTitle: 'Незабаром познайомимося', emptyText: 'Тут з’являться фотографії та розповіді наших екскурсоводів: їхній досвід, улюблені місця та підхід до подорожей.' } },
  { path: 'gallery', loadComponent: () => import('./pages/gallery').then(m => m.Gallery), title: 'Галерея Трансильванії | Відкрий Трансильванію', data: { description: 'Наші фотографії з подорожей: замки, гірські краєвиди та прогулянки. Відчуйте атмосферу Трансильванії.' } },
  { path: '**', loadComponent: () => import('./pages/not-found').then(m => m.NotFound), title: 'Сторінку не знайдено | Відкрий Трансильванію', data: { description: 'Цю сторінку не знайдено. Поверніться на головну та продовжуйте знайомство з Трансильванією.' } },
];
