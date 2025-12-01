import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatButtonModule, MatMenuModule],
  template: `
    <mat-toolbar color="primary" class="app-toolbar">
      <button class="menu-btn" mat-icon-button (click)="menuToggle.emit()">
        <mat-icon>menu</mat-icon>
      </button>
      <a class="brand" [routerLink]="isAuthenticated ? '/dashboard' : '/'">
        <mat-icon>link</mat-icon>
        <span>OneLink</span>
      </a>
      <span class="spacer"></span>

      <ng-container *ngIf="isAuthenticated; else unauth">
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
      </ng-container>

      <ng-template #unauth>
        <ng-container *ngIf="!hideAuth">
          <a mat-button routerLink="/login">Sign In</a>
          <a mat-raised-button color="accent" routerLink="/register">Get Started</a>
        </ng-container>
      </ng-template>
    </mat-toolbar>

    <mat-menu #userMenu="matMenu">
      <button mat-menu-item routerLink="/profile">
        <mat-icon>person</mat-icon>
        <span>Profile</span>
      </button>
      <button mat-menu-item routerLink="/settings">
        <mat-icon>settings</mat-icon>
        <span>Settings</span>
      </button>
      <button mat-menu-item (click)="logout()">
        <mat-icon>logout</mat-icon>
        <span>Logout</span>
      </button>
    </mat-menu>
  `,
  styles: [`
    .app-toolbar { position: sticky; top: 0; z-index: 1000; }
    .brand { display: inline-flex; align-items: center; gap: 8px; color: #fff; text-decoration: none; font-weight: 600; }
    .spacer { flex: 1 1 auto; }
    .menu-btn { margin-right: 8px; display: none; }
    @media (max-width: 768px) { .menu-btn { display: inline-flex; } }
  `]
})
export class HeaderComponent {
  @Input() hideAuth = false; // hide guest auth actions on public pages
  @Output() menuToggle = new EventEmitter<void>();
  isAuthenticated = false;

  constructor(private auth: AuthService, private router: Router) {
    this.auth.isAuthenticated$.subscribe(v => this.isAuthenticated = v);
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}