import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RegisterService } from '../../core/auth/services/register.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly _Router = inject(Router);
  private readonly registerService = inject(RegisterService);
  private readonly fb = inject(FormBuilder);
  signupError = '';

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rePassword: ['', [Validators.required, this.confirmPasswordValidator()]],
    phone: ['', [Validators.required, Validators.pattern(/^(010|011|012|015)\d{8}$/)]],
    terms: [false, Validators.requiredTrue],
  });

  constructor() {
    this.registerForm.get('password')?.valueChanges.subscribe(() => {
      this.registerForm.get('rePassword')?.updateValueAndValidity();
    });
  }

  private confirmPasswordValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) {
        return null;
      }

      const password = parent.get('password')?.value;
      const rePassword = control.value;

      return password === rePassword ? null : { passwordMismatch: true };
    };
  }

  buildSignupPayload() {
    const { name, email, password, rePassword, phone } = this.registerForm.getRawValue();
    return { name, email, password, rePassword, phone };
  }

  registerSubmit(): void {
    this.signupError = '';

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      if (!this.registerForm.get('terms')?.value) {
        this.signupError = 'Please agree to the Terms & Conditions and Privacy Policy.';
      }
      return;
    }

    const payload = this.buildSignupPayload();

    this.registerService.signup(payload).subscribe({
      next: (response) => {
        console.log('Registration successful', response);
        this._Router.navigate(['/login']);
      },
      error: (error) => {
        const message = error?.error?.message;

        this.signupError = message?.toLowerCase().includes('email')
          ? 'This account is already registered. Please use another email.'
          : 'Registration failed. Please check your information and try again.';

        console.error('Registration failed', error);
      },
    });
  }
}