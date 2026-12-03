import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductElement } from '../models/interfaces/product';
import { environment } from '../../../environments/environment.development';

@Service()
export class ProductosService {
  private readonly httpClient: HttpClient = inject<HttpClient>(HttpClient);
  private readonly url: string = environment.products;

  public getProductos(limit: number = 20, skip: number = 0): Observable<Product> {
    const params: HttpParams = new HttpParams().append('limit', limit).append('skip', skip);
    const headers: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer`,
    });

    return this.httpClient.get<Product>(this.url, { headers, params });
  }

  public getProductoById(id: number): Observable<ProductElement> {
    return this.httpClient.get<ProductElement>(`${this.url}/${id}`);
  }
}
