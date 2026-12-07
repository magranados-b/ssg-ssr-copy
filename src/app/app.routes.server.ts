import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'productos',
    renderMode: RenderMode.Server,
  },
  {
    path: 'productos/:id',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'ofertas',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'nosotros',
    renderMode: RenderMode.Server,
  },
  {
    path: 'contacto',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
