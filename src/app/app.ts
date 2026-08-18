import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navber } from "./layouts/navber/navber";
import { Footer } from "./layouts/footer/footer";
import { NgxSpinnerComponent } from "ngx-spinner";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navber, Footer, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('e-commerce');
}
