import { RenderMode, ServerRoute } from '@angular/ssr';
import { tours } from './tours';
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'tours', renderMode: RenderMode.Prerender },
  ...tours.map<ServerRoute>(tour => ({ path: `tours/${tour.slug}`, renderMode: RenderMode.Prerender })),
  { path: 'guides', renderMode: RenderMode.Prerender },
  { path: 'gallery', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
