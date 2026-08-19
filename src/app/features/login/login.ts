import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';
import { RegisterService } from '../../core/auth/services/register.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly _Router = inject(Router);
  private readonly _ActivatedRoute = inject(ActivatedRoute);
  private readonly _authService = inject(AuthService);
  private readonly _RegisterService = inject(RegisterService);
  private readonly fb = inject(FormBuilder);
  loginError = '';

  formlogin = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  loginSubmit(): void {
    this.loginError = '';

    if (this.formlogin.invalid) {
      this.formlogin.markAllAsTouched();
      return;
    }

    this._RegisterService.signin(this.formlogin.value).subscribe({
      next: (response) => {
        console.log('Login successful', response);
        const userName = response.user?.name ?? response.name ?? 'Account';
        this._authService.login(response.token, userName);
        const returnUrl = this._ActivatedRoute.snapshot.queryParamMap.get('returnUrl');
        this._Router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/');
      },
      error: (error) => {
        const message = error?.error?.message ?? '';
        const normalized = message.toLowerCase();

        this.loginError =
          normalized.includes('email') || normalized.includes('password')
            ? 'Email or password is incorrect.'
            : 'Login failed. Please check your credentials.';

        console.error('Login failed', error);
      },
    });
  }
}
