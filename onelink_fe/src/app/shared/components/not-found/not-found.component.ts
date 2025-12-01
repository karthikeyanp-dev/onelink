import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="error-illustration">
          <mat-icon class="error-icon">error_outline</mat-icon>
          <div class="error-code">404</div>
        </div>
        
        <mat-card class="error-card">
          <mat-card-content>
            <h1>Page Not Found</h1>
            <p class="error-message">
              Sorry, the page you are looking for doesn't exist or has been moved.
            </p>
            <p class="error-suggestion">
              You might want to check the URL or go back to the homepage.
            </p>
            
            <div class="action-buttons">
              <button mat-raised-button color="primary" routerLink="/dashboard">
                <mat-icon>home</mat-icon>
                Go to Dashboard
              </button>
              
              <button mat-stroked-button (click)="goBack()">
                <mat-icon>arrow_back</mat-icon>
                Go Back
              </button>
            </div>
            
            <div class="helpful-links">
              <h3>Helpful Links</h3>
              <ul>
                <li><a routerLink="/dashboard" mat-button>Dashboard</a></li>
                <li><a routerLink="/collections" mat-button>Collections</a></li>
                <li><a routerLink="/links" mat-button>My Links</a></li>
                <li><a routerLink="/profile" mat-button>Profile</a></li>
              </ul>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .not-found-content {
      text-align: center;
      max-width: 600px;
      width: 100%;
    }

    .error-illustration {
      margin-bottom: 32px;
    }

    .error-icon {
      font-size: 120px;
      width: 120px;
      height: 120px;
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 16px;
    }

    .error-code {
      font-size: 6rem;
      font-weight: 700;
      color: white;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
      margin-bottom: 16px;
      line-height: 1;
    }

    .error-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }

    .error-card mat-card-content {
      padding: 40px;
    }

    .error-card h1 {
      margin: 0 0 16px 0;
      color: #333;
      font-size: 2rem;
      font-weight: 600;
    }

    .error-message {
      font-size: 1.1rem;
      color: #666;
      margin-bottom: 12px;
      line-height: 1.6;
    }

    .error-suggestion {
      font-size: 1rem;
      color: #888;
      margin-bottom: 32px;
      line-height: 1.5;
    }

    .action-buttons {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }

    .action-buttons button {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 140px;
    }

    .helpful-links {
      border-top: 1px solid #e0e0e0;
      padding-top: 32px;
    }

    .helpful-links h3 {
      margin: 0 0 16px 0;
      color: #333;
      font-size: 1.1rem;
      font-weight: 500;
    }

    .helpful-links ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }

    .helpful-links li {
      margin: 0;
    }

    .helpful-links a {
      color: #1976d2;
      text-decoration: none;
      font-size: 0.9rem;
    }

    .helpful-links a:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .not-found-container {
        padding: 16px;
      }
      
      .error-code {
        font-size: 4rem;
      }
      
      .error-icon {
        font-size: 80px;
        width: 80px;
        height: 80px;
      }
      
      .error-card mat-card-content {
        padding: 24px;
      }
      
      .error-card h1 {
        font-size: 1.5rem;
      }
      
      .action-buttons {
        flex-direction: column;
        align-items: center;
      }
      
      .action-buttons button {
        width: 100%;
        max-width: 200px;
      }
      
      .helpful-links ul {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .error-code {
        font-size: 3rem;
      }
      
      .error-card h1 {
        font-size: 1.3rem;
      }
      
      .error-message,
      .error-suggestion {
        font-size: 0.9rem;
      }
    }
  `]
})
export class NotFoundComponent {
  constructor(private router: Router) {}

  goBack(): void {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      // If no history, navigate to dashboard using router
      this.router.navigate(['/dashboard']);
    }
  }
}