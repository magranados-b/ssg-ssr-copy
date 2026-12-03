import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout.component').then(
        (m) => m.PublicLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/inicio/inicio.component').then((m) => m.InicioComponent),
      },
      {
        path: 'productos',
        loadComponent: () =>
          import('./features/productos/productos.component').then((m) => m.ProductosComponent),
      },
      {
        path: 'productos/:id',
        loadComponent: () =>
          import('./features/productos/pages/producto-detalle/producto-detalle').then((m) => m.ProductoDetalle),
      },
      {
        path: 'ofertas',
        loadComponent: () =>
          import('./features/ofertas/ofertas.component').then((m) => m.OfertasComponent),
      },
      {
        path: 'nosotros',
        loadComponent: () =>
          import('./features/nosotros/nosotros.component').then((m) => m.NosotrosComponent),
      },
      {
        path: 'contacto',
        loadComponent: () =>
          import('./features/contacto/contacto.component').then((m) => m.ContactoComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
