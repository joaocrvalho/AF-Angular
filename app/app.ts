import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Financas } from './financas/financas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Financas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
