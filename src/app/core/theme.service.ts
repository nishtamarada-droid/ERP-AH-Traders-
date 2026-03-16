import { Injectable, signal } from '@angular/core';

export type ThemeType = 'dark' | 'light' | 'midnight' | 'white' | 'blue' | 'grey';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  currentTheme = signal<ThemeType>('dark');

  constructor() {
    const savedTheme = localStorage.getItem('erp-theme') as ThemeType;
    if (savedTheme) {
      this.setTheme(savedTheme);
    }
  }

  setTheme(theme: ThemeType) {
    this.currentTheme.set(theme);
    localStorage.setItem('erp-theme', theme);
    
    // Remove all theme classes and add the new one
    document.body.classList.remove('theme-dark', 'theme-light', 'theme-midnight', 'theme-white');
    document.body.classList.add(`theme-${theme}`);
  }
}
