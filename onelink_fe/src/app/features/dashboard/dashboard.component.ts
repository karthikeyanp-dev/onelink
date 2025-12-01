import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../core/services/auth.service';
import { LayoutService } from '../../core/services/layout.service';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatGridListModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #sidenav mode="side" opened class="sidenav">
          <mat-nav-list>
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <span matListItemTitle>Dashboard</span>
            </a>
            <a mat-list-item routerLink="/collections" routerLinkActive="active">
              <mat-icon matListItemIcon>folder</mat-icon>
              <span matListItemTitle>Collections</span>
            </a>
            <a mat-list-item routerLink="/links" routerLinkActive="active">
              <mat-icon matListItemIcon>link</mat-icon>
              <span matListItemTitle>Links</span>
            </a>
            <a mat-list-item routerLink="/profile" routerLinkActive="active">
              <mat-icon matListItemIcon>person</mat-icon>
              <span matListItemTitle>Profile</span>
            </a>
            <a mat-list-item routerLink="/settings" routerLinkActive="active">
              <mat-icon matListItemIcon>settings</mat-icon>
              <span matListItemTitle>Settings</span>
            </a>
            <a mat-list-item (click)="logout()">
              <mat-icon matListItemIcon>logout</mat-icon>
              <span matListItemTitle>Logout</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="main-content">
          <div class="content-wrapper">
            <div class="dashboard-header">
              <h1>Welcome back, {{currentUser?.name || 'User'}}!</h1>
              <p>Manage your links and collections efficiently</p>
            </div>

            <mat-grid-list cols="4" rowHeight="200px" gutterSize="16px" class="dashboard-grid">
              <mat-grid-tile>
                <mat-card class="dashboard-card">
                  <mat-card-header>
                    <mat-icon mat-card-avatar>link</mat-icon>
                    <mat-card-title>Total Links</mat-card-title>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="stat-number">{{stats.totalLinks}}</div>
                  </mat-card-content>
                </mat-card>
              </mat-grid-tile>

              <mat-grid-tile>
                <mat-card class="dashboard-card">
                  <mat-card-header>
                    <mat-icon mat-card-avatar>folder</mat-icon>
                    <mat-card-title>Collections</mat-card-title>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="stat-number">{{stats.totalCollections}}</div>
                  </mat-card-content>
                </mat-card>
              </mat-grid-tile>

              <mat-grid-tile>
                <mat-card class="dashboard-card">
                  <mat-card-header>
                    <mat-icon mat-card-avatar>visibility</mat-icon>
                    <mat-card-title>Total Views</mat-card-title>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="stat-number">{{stats.totalViews}}</div>
                  </mat-card-content>
                </mat-card>
              </mat-grid-tile>

              <mat-grid-tile>
                <mat-card class="dashboard-card">
                  <mat-card-header>
                    <mat-icon mat-card-avatar>trending_up</mat-icon>
                    <mat-card-title>This Month</mat-card-title>
                  </mat-card-header>
                  <mat-card-content>
                    <div class="stat-number">{{stats.monthlyViews}}</div>
                  </mat-card-content>
                </mat-card>
              </mat-grid-tile>
            </mat-grid-list>

            <div class="quick-actions">
              <h2>Quick Actions</h2>
              <div class="action-buttons">
                <button mat-raised-button color="primary" routerLink="/links/create">
                  <mat-icon>add</mat-icon>
                  Add New Link
                </button>
                <button mat-raised-button color="accent" routerLink="/collections/create">
                  <mat-icon>create_new_folder</mat-icon>
                  Create Collection
                </button>
              </div>
            </div>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>

    <!-- Removed userMenu since header now handles it -->
  `,
  styles: [`
    .dashboard-container { height: calc(100vh - 0px); display: flex; flex-direction: column; }
    .spacer { flex: 1 1 auto; }
    .sidenav-container { flex: 1; margin-top: 0; }
    .sidenav { width: 250px; background: #fafafa; }
    .main-content { padding: 0; }
    .content-wrapper { padding: 24px; max-width: 1200px; margin: 0 auto; }
    .dashboard-header { margin-bottom: 32px; }
    .dashboard-header h1 { margin: 0 0 8px 0; color: #333; }
    .dashboard-header p { margin: 0; color: #666; }
    .dashboard-grid { margin-bottom: 32px; }
    .dashboard-card { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; }
    .stat-number { font-size: 2.5rem; font-weight: bold; text-align: center; color: #3f51b5; }
    .quick-actions h2 { margin-bottom: 16px; color: #333; }
    .action-buttons { display: flex; gap: 16px; }
    .action-buttons button { display: flex; align-items: center; gap: 8px; }
    .active { background-color: rgba(63, 81, 181, 0.1); }
    @media (max-width: 768px) { .dashboard-grid { grid-template-columns: repeat(2, 1fr); } .action-buttons { flex-direction: column; } }
  `]
})
export class DashboardComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  currentUser: any;
  stats = {
    totalLinks: 0,
    totalCollections: 0,
    totalViews: 0,
    monthlyViews: 0
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private layout: LayoutService
  ) {}

  ngOnInit(): void {
    // Force refresh authentication state to prevent cached access
    this.authService.refreshAuthState();

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Toggle sidenav when header menu button is clicked
    this.layout.menuToggle$.subscribe(() => {
      if (this.sidenav) {
        this.sidenav.toggle();
      }
    });

    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    // TODO: Implement actual API calls to load dashboard statistics
    // For now, using mock data
    this.stats = {
      totalLinks: 42,
      totalCollections: 8,
      totalViews: 1250,
      monthlyViews: 340
    };
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout error:', error);
        // Navigate to login even if logout fails
        this.router.navigate(['/login']);
      }
    });
  }
}