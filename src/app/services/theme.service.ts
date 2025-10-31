import { Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  isDarkThemeSignal = signal<boolean>(this.getStoredTheme());
  isDarkTheme$ = toObservable(this.isDarkThemeSignal);

  constructor() {
    this.applyTheme(this.isDarkThemeSignal());
  }

  private getStoredTheme(): boolean {
    const storedTheme = localStorage.getItem('isDarkTheme');
    return storedTheme
      ? JSON.parse(storedTheme)
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  toggleTheme(): void {
    const newTheme = !this.isDarkThemeSignal();
    this.isDarkThemeSignal.set(newTheme);
    localStorage.setItem('isDarkTheme', JSON.stringify(newTheme));
    this.applyTheme(newTheme);
  }

  private applyTheme(isDark: boolean): void {
    document.documentElement.setAttribute(
      'data-bs-theme',
      isDark ? 'dark' : 'light'
    );
  }
}
