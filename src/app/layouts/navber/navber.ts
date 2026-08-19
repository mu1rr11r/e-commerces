import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-navber',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navber.html',
  styleUrl: './navber.css',
})
export class Navber {
  protected readonly authService = inject(AuthService);

  logout(): void {
    this.authService.logout();
  }
}
