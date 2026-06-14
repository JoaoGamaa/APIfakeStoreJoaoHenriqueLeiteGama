import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { StoreUser } from '../models/fake-store.models';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-detalhe-usuario',
  imports: [RouterLink],
  templateUrl: './detalhe-usuario.html',
  styleUrl: './detalhe-usuario.css',
})
export class DetalheUsuario implements OnInit {
  user: StoreUser | null = null;
  loading = true;
  error = '';

  constructor(
    public auth: AuthService,
    private router: Router,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.auth
      .getCurrentUser()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cd.detectChanges();
        }),
      )
      .subscribe({
        next: (user) => {
          this.user = user;

          if (!user) {
            void this.router.navigateByUrl('/login');
          }
        },
        error: () => {
          this.error = 'Nao foi possivel carregar seus dados cadastrados.';
          this.cd.detectChanges();
        },
      });
  }

  get fullName(): string {
    if (!this.user) {
      return '';
    }

    return `${this.user.name.firstname} ${this.user.name.lastname}`;
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}
