import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosService } from '../../../../core/services/productos.service';
import { HttpErrorResponse } from '@angular/common/http';
import { map, Subscription, tap } from 'rxjs';
import { Product, ProductElement } from '../../../../core/models/interfaces/product';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [MatCardModule, MatPaginatorModule],
  selector: 'app-producto-detalle',
  styleUrl: './producto-detalle.scss',
  templateUrl: './producto-detalle.html',
})
export class ProductoDetalle implements OnInit, OnDestroy {
  private readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
  private readonly router: Router = inject<Router>(Router);
  private readonly productosService: ProductosService = inject<ProductosService>(ProductosService);
  public errorMessage: WritableSignal<string> = signal<string>('');
  public pageIndex: WritableSignal<number> = signal<number>(0);
  public producto: WritableSignal<ProductElement | null> = signal<ProductElement | null>(null);
  private globalSubscription: Subscription = new Subscription();

  ngOnInit(): void {
    const id: string | null = this.activatedRoute.snapshot.paramMap.get('id');

    if (id === null || !/^[1-9]\d*$/.test(id)) {
      this.router.navigate(['/productos']);
      return;
    }

    this.getProductoById(Number(id));
  }

  ngOnDestroy(): void {
    this.globalSubscription.unsubscribe();
  }

  private getProductoById(id: number): void {
    const subscription: Subscription = this.productosService.getProductoById(id).subscribe({
      next: (producto: ProductElement) => {
        this.producto.set(producto);
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          this.errorMessage.set(error.message);
        } else {
          this.errorMessage.set('Ha ocurrido un error inesperado');
        }
      },
    });

    this.globalSubscription.add(subscription);
  }

  public handlePageEvent(pageEvent: PageEvent) {
    this.pageIndex.set(pageEvent.pageIndex);
  }

}
