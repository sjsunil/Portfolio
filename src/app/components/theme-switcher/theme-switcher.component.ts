import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [NgClass],
  template: `
    <button class="btn btn-link text-decoration-none" (click)="toggleTheme()">
      <i
        class="bi"
        [ngClass]="isDarkTheme() ? 'bi-moon-fill' : 'bi-sun-fill'"
      ></i>
    </button>
  `,
  styles: [
    `
      .btn {
        padding: 0.5rem;
        color: inherit;
        transition: transform 0.3s ease;
      }
      .btn:hover {
        transform: rotate(15deg);
      }
      .bi {
        font-size: 1.25rem;
      }
    `,
  ],
})
export class ThemeSwitcherComponent {
  private themeService = inject(ThemeService);
  protected isDarkTheme = this.themeService.isDarkThemeSignal;

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
