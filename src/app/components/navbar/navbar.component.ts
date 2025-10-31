import { Component, HostBinding, inject } from '@angular/core';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';
import { ThemeService } from '../../services/theme.service';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ThemeSwitcherComponent, LogoComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private themeService = inject(ThemeService);
  private isDarkTheme = this.themeService.isDarkThemeSignal;

  @HostBinding('class.navbar-light') get isLight() {
    return !this.isDarkTheme();
  }

  @HostBinding('class.navbar-dark') get isDark() {
    return this.isDarkTheme();
  }
}
