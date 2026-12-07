import { RenderMode, ServerRoute } from '@angular/ssr';
import { ProductosService } from './core/services/productos.service';
import { inject } from '@angular/core';
import { firstValueFrom, map } from 'rxjs';
import { Product, ProductElement } from './core/models/interfaces/product';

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
    async getPrerenderParams() {
      const productosService: ProductosService = inject<ProductosService>(ProductosService);

      return await firstValueFrom(
        productosService.getProductos(1, 0).pipe(
          map((product: Product) => product.products),
          map((products: ProductElement[]) =>
            products.map((product: ProductElement) => {
              return { id: String(product.id) };
            }),
          ),
        ),
      );
    },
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
