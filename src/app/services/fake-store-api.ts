import { Injectable } from '@angular/core';
import { from, Observable, timeout } from 'rxjs';
import { AuthResponse, Product, StoreUser } from '../models/fake-store.models';

@Injectable({
  providedIn: 'root',
})
export class FakeStoreApiService {
  private readonly baseUrl = 'https://fakestoreapi.com';

  getProducts(): Observable<Product[]> {
    return this.get<Product[]>('/products');
  }

  getProduct(id: number): Observable<Product> {
    return this.get<Product>(`/products/${id}`);
  }

  login(username: string, password: string): Observable<AuthResponse> {
    return this.post<AuthResponse>('/auth/login', {
      username,
      password,
    });
  }

  getUsers(): Observable<StoreUser[]> {
    return this.get<StoreUser[]>('/users');
  }

  getUser(id: number): Observable<StoreUser> {
    return this.get<StoreUser>(`/users/${id}`);
  }

  private get<T>(path: string): Observable<T> {
    return from(
      fetch(`${this.baseUrl}${path}`).then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao buscar dados da API.');
        }

        return response.json() as Promise<T>;
      }),
    ).pipe(timeout(10000));
  }

  private post<T>(path: string, body: object): Observable<T> {
    return from(
      fetch(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }).then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao enviar dados para a API.');
        }

        return response.json() as Promise<T>;
      }),
    ).pipe(timeout(10000));
  }
}
