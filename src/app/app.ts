import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LanguageService } from './language';

@Component({ selector: 'app-root', imports: [RouterOutlet, RouterLink, RouterLinkActive], templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  readonly i18n = inject(LanguageService);
  menuOpen = false;
  isDark = false;
  private readonly themeKey = 'jorge-portfolio-theme';
  navigation = [
    { key: 'nav.home', path: '/' },
    { key: 'nav.about', path: '/sobre' },
    { key: 'nav.portfolio', path: '/portfolio' },
    { key: 'nav.blog', path: '/blog' },
    { key: 'nav.contact', path: '/contato' },
    { key: 'nav.admin', path: '/admin' },
  ];

  constructor() {
    this.isDark = localStorage.getItem(this.themeKey) === 'dark';
    this.applyTheme();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    localStorage.setItem(this.themeKey, this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() { document.documentElement.dataset['theme'] = this.isDark ? 'dark' : 'light'; }
}
