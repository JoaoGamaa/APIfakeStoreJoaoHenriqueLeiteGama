import { Injectable } from '@angular/core';
import { map, Observable, of, switchMap, tap } from 'rxjs';
import { StoreUser } from '../models/fake-store.models';
import { FakeStoreApiService } from './fake-store-api';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  token: string | null = null;
  usuarioLogado: StoreUser | null = null;

  constructor(private api: FakeStoreApiService) {}

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  login(username: string, password: string): Observable<StoreUser> {
    return this.api.login(username, password).pipe(
      switchMap((resposta) =>
        this.api.getUsers().pipe(
          map((usuarios) => {
            const usuario = usuarios.find((item) => item.username === username);

            if (!usuario) {
              throw new Error('Usuario nao encontrado.');
            }

            return {
              token: resposta.token,
              usuario,
            };
          }),
        ),
      ),
      tap((dados) => {
        this.token = dados.token;
        this.usuarioLogado = dados.usuario;
      }),
      map((dados) => dados.usuario),
    );
  }

  getCurrentUser(): Observable<StoreUser | null> {
    if (!this.usuarioLogado) {
      return of(null);
    }

    return this.api.getUser(this.usuarioLogado.id);
  }

  logout(): void {
    this.token = null;
    this.usuarioLogado = null;
  }
}
