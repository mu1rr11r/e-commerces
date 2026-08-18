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
  selector: 'app-forgetpasword',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './forgetpasword.html',
  styleUrl: './forgetpasword.css',
})
export class Forgetpasword {
  private readonly router = inject(Router);
  private readonly registerService = inject(RegisterService);
  private readonly fb = inject(FormBuilder);

  currentStep = 0;
  submitMessage = '';

  forgetForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    resetCode: ['', [Validators.required, Validators.minLength(6)]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required, this.passwordMatchValidator()]],
  });

  constructor() {
    this.forgetForm.get('newPassword')?.valueChanges.subscribe(() => {
      this.forgetForm.get('confirmPassword')?.updateValueAndValidity();
    });
  }

  private passwordMatchValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) return null;

      const password = parent.get('newPassword')?.value;
      const confirmPassword = control.value;

      return password === confirmPassword ? null : { passwordMismatch: true };
    };
  }

  nextStep(): void {
    this.submitMessage = '';

    if (this.currentStep === 0) {
      if (this.forgetForm.get('email')?.invalid) {
        this.forgetForm.get('email')?.markAsTouched();
        return;
      }

      this.registerService.forgetPassword({ email: this.forgetForm.value.email }).subscribe({
        next: () => {
          this.currentStep = 1;
          this.submitMessage = 'Reset code sent successfully. Please check your email.';
        },
        error: (error) => {
          this.submitMessage = this.getErrorMessage(error, 'email');
        },
      });
      return;
    }

    if (this.currentStep === 1) {
      if (this.forgetForm.get('resetCode')?.invalid) {
        this.forgetForm.get('resetCode')?.markAsTouched();
        return;
      }

      this.registerService.verifyResetPasswordToken({ resetCode: this.forgetForm.value.resetCode }).subscribe({
        next: () => {
          this.currentStep = 2;
          this.submitMessage = 'Code verified. Please enter your new password.';
        },
        error: (error) => {
          this.submitMessage = this.getErrorMessage(error, 'code');
        },
      });
      return;
    }

    if (this.currentStep === 2) {
      if (this.forgetForm.invalid) {
        this.forgetForm.markAllAsTouched();
        this.submitMessage = 'Please fix the highlighted fields before continuing.';
        return;
      }

      this.registerService.resetPassword({
        email: this.forgetForm.value.email,
        newPassword: this.forgetForm.value.newPassword,
      }).subscribe({
        next: () => {
          this.submitMessage = 'Password updated successfully.';
          setTimeout(() => this.router.navigate(['/home']), 800);
        },
        error: (error) => {
          this.submitMessage = this.getErrorMessage(error, 'password');
        },
      });
    }
  }

  previousStep(): void {
    if (this.currentStep > 0) {
      this.currentStep -= 1;
      this.submitMessage = '';
    }
  }

  private getErrorMessage(error: any, type: 'email' | 'code' | 'password'): string {
    const message = error?.error?.message ?? '';
    const normalized = message.toLowerCase();

    if (type === 'email') {
      return normalized.includes('email')
        ? 'This email is not registered.'
        : 'Failed to send reset code. Please try again.';
    }

    if (type === 'code') {
      return normalized.includes('code') || normalized.includes('reset')
        ? 'Invalid or expired verification code.'
        : 'Verification failed. Please try again.';
    }

    return normalized.includes('password')
      ? 'Password reset failed. Please check your new password.'
      : 'Password reset failed. Please try again.';
  }
}
