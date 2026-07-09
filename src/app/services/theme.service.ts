import { Injectable } from '@angular/core';

type Theme = 'dark' | 'light';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storageKey = 'portfolio-theme';
  private currentTheme: Theme = 'dark';

  constructor() {
    this.initializeTheme();
  }

  get isDark(): boolean {
    return this.currentTheme === 'dark';
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(this.currentTheme);
    localStorage.setItem(this.storageKey, this.currentTheme);
  }

  private initializeTheme(): void {
    const storedTheme = localStorage.getItem(this.storageKey) as Theme | null;
    if (storedTheme === 'dark' || storedTheme === 'light') {
      this.currentTheme = storedTheme;
    } else {
      this.currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    this.applyTheme(this.currentTheme);
  }

  private applyTheme(theme: Theme): void {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    root.classList.toggle('theme-light', theme === 'light');
  }
}
