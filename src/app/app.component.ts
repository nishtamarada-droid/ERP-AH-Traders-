import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth.service';
import { ThemeService, ThemeType } from './core/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  showProfileMenu = false;
  showThemeSelection = false;

  constructor(
    public auth: AuthService,
    public theme: ThemeService
  ) { }

  setTheme(type: ThemeType) {
    this.theme.setTheme(type);
  }
}
