import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <h1>Facility Inspection Dashboard</h1>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
        <a routerLink="/facilities" routerLinkActive="active">Facilities</a>
        <a routerLink="/inspect" routerLinkActive="active">New Inspection</a>
      </nav>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar { background: #0f172a; color: #fff; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .navbar h1 { margin: 0; font-size: 1.4rem; }
    nav { display: flex; gap: 1.25rem; }
    nav a { color: #cbd5e1; text-decoration: none; font-weight: 600; }
    nav a.active, nav a:hover { color: #fff; text-decoration: underline; }
    .container { max-width: 1100px; margin: 1.5rem auto; padding: 0 1rem; }
  `]
})
export class App {}
