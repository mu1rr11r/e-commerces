import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navber',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navber.html',
  styleUrl: './navber.css',
})
export class Navber {}
