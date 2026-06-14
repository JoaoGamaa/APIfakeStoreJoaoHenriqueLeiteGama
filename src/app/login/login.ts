import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private auth: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef,
  ) {}

  fillDemoUser(): void {
    this.username = 'mor_2314';
    this.password = '83r5^_';
    this.error = '';
  }

  submit(): void {
    if (!this.username.trim() || !this.password.trim()) {
      this.error = 'Informe usuario e senha para entrar.';
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth
      .login(this.username.trim(), this.password)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cd.detectChanges();
        }),
      )
      .subscribe({
        next: () => {
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/minha-conta';
          void this.router.navigateByUrl(returnUrl);
        },
        error: () => {
          this.error = 'Login invalido. Confira o usuario e a senha da Fake Store API.';
          this.cd.detectChanges();
        },
      });
  }
}
