import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { publishedTours } from './tours';
import { guides } from './guides-data';
import { transportGroups } from './transport-data';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, title: "text.tours_to_transylvania_from_ukraine_discover_transylvania", data: { description: "text.discover_transylvania_bran_castle_bra_ov_and" } },
  { path: 'tours', loadComponent: () => import('./pages/tours').then(m => m.Tours), title: "text.our_tours_discover_transylvania", data: { description: "text.tours_to_romania_transylvania_s_castles_spa" } },
  ...publishedTours.map(tour => ({ path: `tours/${tour.slug}`, loadComponent: () => import('./pages/tour-detail').then(m => m.TourDetail), title: `${tour.title} | text.discover_transylvania`, data: { tour, description: tour.summary } })),
  { path: 'guides', loadComponent: () => import('./pages/guides').then(m => m.Guides), title: "text.our_guides_and_historical_expert_discover_transylvania", data: { description: "text.meet_our_team_guides_alina_donchevska_and" } },
  ...guides.map(guide => ({ path: `guides/${guide.slug}`, loadComponent: () => import('./pages/guide-detail').then(m => m.GuideDetail), title: `${guide.name} | text.discover_transylvania`, data: { guide, description: `${guide.name} — ${guide.role}. ${guide.summary}` } })),
  { path: 'transport', loadComponent: () => import('./pages/transport').then(m => m.Transport), title: "text.our_transport_discover_transylvania", data: { description: "text.explore_our_transport_in_photos_minibuses_passenger" } },
  ...transportGroups.map(transport => ({ path: `transport/${transport.slug}`, loadComponent: () => import('./pages/transport-detail').then(m => m.TransportDetail), title: `${transport.title} | text.discover_transylvania`, data: { transport, description: transport.description } })),
  { path: 'gallery', loadComponent: () => import('./pages/gallery').then(m => m.Gallery), title: "text.transylvania_photo_gallery_discover_transylvania", data: { description: "text.our_travel_photos_castles_mountain_scenery_and" } },
  { path: 'contacts', loadComponent: () => import('./pages/contacts').then(m => m.Contacts), title: 'contacts.metaTitle', data: { description: 'contacts.metaDescription' } },
  { path: '**', loadComponent: () => import('./pages/not-found').then(m => m.NotFound), title: "text.page_not_found_discover_transylvania", data: { description: "text.this_page_could_not_be_found_return" } },
];
