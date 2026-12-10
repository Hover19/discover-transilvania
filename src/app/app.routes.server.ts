import { RenderMode, ServerRoute } from '@angular/ssr';
import { publishedTours } from './tours';
import { guides } from './guides-data';
import { transportGroups } from './transport-data';
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'tours', renderMode: RenderMode.Prerender },
  ...publishedTours.map<ServerRoute>(tour => ({ path: `tours/${tour.slug}`, renderMode: RenderMode.Prerender })),
  { path: 'guides', renderMode: RenderMode.Prerender },
  ...guides.map<ServerRoute>(guide => ({ path: `guides/${guide.slug}`, renderMode: RenderMode.Prerender })),
  { path: 'transport', renderMode: RenderMode.Prerender },
  ...transportGroups.map<ServerRoute>(transport => ({ path: `transport/${transport.slug}`, renderMode: RenderMode.Prerender })),
  { path: 'gallery', renderMode: RenderMode.Prerender },
  { path: 'contacts', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
