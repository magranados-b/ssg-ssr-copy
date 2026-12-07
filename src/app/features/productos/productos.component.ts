import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductosService } from '../../core/services/productos.service';
import { Product, ProductElement } from '../../core/models/interfaces/product';
import { HttpErrorResponse } from '@angular/common/http';
import { map, Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  imports: [MatButtonModule, MatCardModule, MatPaginatorModule],
  selector: 'app-productos',
  styleUrl: './productos.component.scss',
  templateUrl: './productos.component.html',
})
export class ProductosComponent implements OnInit, OnDestroy {
  private readonly productosService: ProductosService = inject<ProductosService>(ProductosService);
  private readonly router: Router = inject<Router>(Router);
  public productos: WritableSignal<ProductElement[]> = signal<ProductElement[]>([]);
  public errorMessage: WritableSignal<string> = signal<string>('');
  public imageIndexes: WritableSignal<Record<number, number>> = signal<Record<number, number>>({});
  private globalSubscription: Subscription = new Subscription();
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  ngOnInit(): void {
    this.getProductos();
  }

  ngOnDestroy(): void {
    this.globalSubscription.unsubscribe();
  }

  constructor() {
    this.title.setTitle('Catálogo de productos | TechStore');

    this.meta.updateTag({
      name: 'description',
      content:
        'Explora nuestro catálogo de productos tecnológicos en TechStore. Descubre laptops, smartphones, accesorios y más.',
    });
  }

  private getProductos(): void {
    const subscription: Subscription = this.productosService
      .getProductos()
      .pipe(map((product: Product) => product.products))
      .subscribe({
        next: (products: ProductElement[]) => {
          this.productos.set(products);
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse) {
            this.errorMessage.set(error.message);
          } else {
            this.errorMessage.set('Error al obtener productos');
          }
        },
      });

    this.globalSubscription.add(subscription);
  }

  public handlePageEvent(pageEvent: PageEvent, productId: number) {
    this.imageIndexes.update((indexes: Record<number, number>) => ({
      ...indexes,
      [productId]: pageEvent.pageIndex,
    }));
  }

  public getCurrentImage(product: ProductElement): string {
    const imageIndex: number = this.imageIndexes()[product.id] ?? 0;
    return product.images[imageIndex];
  }

  public verDetalleProducto(productId: number): void {
    this.router.navigate(['/productos', productId]);
  }
}
