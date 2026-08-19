import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'token';
  private readonly userNameKey = 'userName';
  readonly isLoggedIn = signal(this.hasStoredToken());
  readonly userName = signal(this.getStoredUserName());

  login(token: string, userName: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, token);
      localStorage.setItem(this.userNameKey, userName);
    }

    this.isLoggedIn.set(true);
    this.userName.set(userName);
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
      localStorage.removeItem(this.userNameKey);
    }

    this.isLoggedIn.set(false);
    this.userName.set('');
  }

  private hasStoredToken(): boolean {
    return isPlatformBrowser(this.platformId) && Boolean(localStorage.getItem(this.storageKey));
  }

  private getStoredUserName(): string {
    return isPlatformBrowser(this.platformId) ? localStorage.getItem(this.userNameKey) ?? '' : '';
  }
}