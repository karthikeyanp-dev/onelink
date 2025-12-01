import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  template: `
    <div class="auth-container">
      <div class="auth-wrapper">
        <!-- Brand Section -->
        <div class="brand-section">
          <div class="brand-logo">
            <mat-icon class="logo-icon">link</mat-icon>
          </div>
          <h1 class="brand-title">OneLink</h1>
          <p class="brand-subtitle">Email Verification</p>
        </div>

        <mat-card class="auth-card">
          <!-- Loading State -->
          <div *ngIf="isVerifying" class="auth-content verification-state">
            <div class="verification-icon">
              <mat-spinner diameter="60"></mat-spinner>
            </div>
            <h2 class="verification-title">Verifying Your Email</h2>
            <p class="verification-message">Please wait while we verify your email address...</p>
          </div>

          <!-- Success State -->
          <div *ngIf="verificationSuccess" class="auth-content verification-state success">
            <div class="verification-icon">
              <mat-icon class="status-icon success-icon">check_circle</mat-icon>
            </div>
            <h2 class="verification-title">Email Verified Successfully!</h2>
            <p class="verification-message">Your email address has been verified. You can now access all features of OneLink.</p>
            
            <div class="auth-actions">
              <button mat-raised-button class="auth-button primary" routerLink="/dashboard">
                <div class="button-content">
                  <mat-icon>dashboard</mat-icon>
                  <span>Go to Dashboard</span>
                </div>
              </button>
              <button mat-stroked-button class="auth-button secondary" routerLink="/login">
                <div class="button-content">
                  <mat-icon>login</mat-icon>
                  <span>Sign In</span>
                </div>
              </button>
            </div>
          </div>

          <!-- Error State -->
          <div *ngIf="verificationError" class="auth-content verification-state error">
            <div class="verification-icon">
              <mat-icon class="status-icon error-icon">error</mat-icon>
            </div>
            <h2 class="verification-title">Verification Failed</h2>
            <p class="verification-message">{{ errorMessage }}</p>
            
            <div class="auth-actions">
              <button mat-raised-button class="auth-button primary" (click)="resendVerification()" [disabled]="isResending">
                <div class="button-content">
                  <div class="button-loading" *ngIf="isResending">
                    <mat-spinner diameter="20"></mat-spinner>
                  </div>
                  <mat-icon *ngIf="!isResending">refresh</mat-icon>
                  <span>{{ isResending ? 'Sending...' : 'Resend Verification' }}</span>
                </div>
              </button>
              <button mat-stroked-button class="auth-button secondary" routerLink="/login">
                <div class="button-content">
                  <mat-icon>login</mat-icon>
                  <span>Back to Sign In</span>
                </div>
              </button>
            </div>
          </div>

          <!-- No Token State -->
          <div *ngIf="!hasToken && !isVerifying" class="auth-content verification-state info">
            <div class="verification-icon">
              <mat-icon class="status-icon info-icon">info</mat-icon>
            </div>
            <h2 class="verification-title">Email Verification Required</h2>
            <p class="verification-message">Please check your email for a verification link, or request a new one below.</p>
            
            <div class="auth-actions">
              <button mat-raised-button class="auth-button primary" (click)="resendVerification()" [disabled]="isResending">
                <div class="button-content">
                  <div class="button-loading" *ngIf="isResending">
                    <mat-spinner diameter="20"></mat-spinner>
                  </div>
                  <mat-icon *ngIf="!isResending">email</mat-icon>
                  <span>{{ isResending ? 'Sending...' : 'Send Verification Email' }}</span>
                </div>
              </button>
              <button mat-stroked-button class="auth-button secondary" routerLink="/auth/login">
                <div class="button-content">
                  <mat-icon>login</mat-icon>
                  <span>Back to Sign In</span>
                </div>
              </button>
            </div>
          </div>
        </mat-card>
        
        <!-- Help Section -->
        <div class="help-section">
          <h3>Verification Help</h3>
          <ul>
            <li>Check your spam or junk folder if you don't see the verification email</li>
            <li>Verification links expire after 24 hours for security</li>
            <li>Make sure you're using the same device and browser</li>
            <li>If you continue to have issues, please contact support</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .auth-wrapper {
      width: 100%;
      max-width: 500px;
    }

    .brand-section {
      text-align: center;
      margin-bottom: 32px;
      color: white;
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 80px;
      height: 80px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 50%;
      margin-bottom: 16px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .logo-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
      color: white;
    }

    .brand-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 8px 0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .brand-subtitle {
      font-size: 1.1rem;
      margin: 0;
      opacity: 0.9;
      font-weight: 300;
    }

    .auth-card {
      padding: 0;
      border-radius: 24px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .auth-content {
      padding: 48px 32px;
    }

    .verification-state {
      text-align: center;
      min-height: 300px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 24px;
    }

    .verification-icon {
      margin-bottom: 8px;
    }

    .verification-title {
      margin: 0;
      font-size: 1.75rem;
      font-weight: 600;
      color: #1a1a1a;
      line-height: 1.3;
    }

    .verification-message {
      margin: 0;
      color: #666;
      line-height: 1.6;
      max-width: 400px;
      font-size: 1rem;
    }

    .status-icon {
      font-size: 80px;
      width: 80px;
      height: 80px;
    }

    .success-icon {
      color: #10b981;
    }

    .error-icon {
      color: #ef4444;
    }

    .info-icon {
      color: #3b82f6;
    }

    .auth-actions {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 32px;
      width: 100%;
      max-width: 320px;
    }

    .auth-button {
      height: 56px;
      border-radius: 16px;
      font-size: 1rem;
      font-weight: 500;
      text-transform: none;
      letter-spacing: 0.025em;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
    }

    .auth-button.primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .auth-button.primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.6);
    }

    .auth-button.secondary {
      border: 2px solid #e5e7eb;
      color: #374151;
      background: white;
    }

    .auth-button.secondary:hover:not(:disabled) {
      border-color: #667eea;
      color: #667eea;
      transform: translateY(-1px);
    }

    .auth-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
    }

    .button-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
    }

    .button-loading {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .help-section {
      margin-top: 32px;
      padding: 24px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      backdrop-filter: blur(15px);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .help-section h3 {
      margin: 0 0 16px 0;
      font-size: 1.2rem;
      font-weight: 600;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }

    .help-section ul {
      margin: 0;
      padding-left: 20px;
    }

    .help-section li {
      margin-bottom: 12px;
      line-height: 1.6;
      font-size: 0.95rem;
      opacity: 0.9;
    }

    @media (max-width: 768px) {
      .auth-container {
        padding: 16px;
      }
      
      .brand-section {
        margin-bottom: 24px;
      }
      
      .brand-logo {
        width: 64px;
        height: 64px;
      }
      
      .logo-icon {
        font-size: 32px;
        width: 32px;
        height: 32px;
      }
      
      .brand-title {
        font-size: 2rem;
      }
      
      .brand-subtitle {
        font-size: 1rem;
      }
      
      .auth-card {
        border-radius: 20px;
      }
      
      .auth-content {
        padding: 32px 24px;
      }
      
      .verification-state {
        min-height: 250px;
        gap: 20px;
      }
      
      .status-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
      }
      
      .verification-title {
        font-size: 1.5rem;
      }
      
      .auth-actions {
        max-width: 100%;
      }
      
      .help-section {
        margin-top: 24px;
        padding: 20px;
        border-radius: 16px;
      }
    }

    @media (max-width: 480px) {
      .auth-content {
        padding: 24px 16px;
      }
      
      .brand-title {
        font-size: 1.75rem;
      }
      
      .verification-title {
        font-size: 1.3rem;
      }
      
      .auth-button {
        height: 52px;
        font-size: 0.95rem;
      }
      
      .help-section {
        padding: 16px;
      }
    }

    /* Dark Mode Support */
    @media (prefers-color-scheme: dark) {
      .auth-card {
        background: rgba(30, 30, 30, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.15);
      }
      
      .verification-title {
        color: #f8fafc;
      }
      
      .verification-message {
        color: #cbd5e1;
      }
      
      .auth-button.secondary {
        background: rgba(55, 65, 81, 0.8);
        border-color: rgba(255, 255, 255, 0.2);
        color: #f8fafc;
      }
      
      .auth-button.secondary:hover:not(:disabled) {
        background: rgba(75, 85, 99, 0.9);
        border-color: #667eea;
        color: #667eea;
      }
      
      .help-section {
        background: rgba(30, 30, 30, 0.6);
        border: 1px solid rgba(255, 255, 255, 0.15);
      }
    }
  `]
})
export class VerifyEmailComponent implements OnInit {
  isVerifying = false;
  verificationSuccess = false;
  verificationError = false;
  isResending = false;
  hasToken = false;
  errorMessage = 'The verification link is invalid or has expired.';
  
  private verificationToken: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Get verification token from URL parameters
    this.route.queryParams.subscribe(params => {
      this.verificationToken = params['token'];
      this.hasToken = !!this.verificationToken;
      
      if (this.verificationToken) {
        this.verifyEmail();
      }
    });
  }

  verifyEmail(): void {
    if (!this.verificationToken) {
      this.verificationError = true;
      this.errorMessage = 'No verification token provided.';
      return;
    }

    this.isVerifying = true;
    this.verificationSuccess = false;
    this.verificationError = false;

    this.authService.verifyEmail(this.verificationToken).subscribe({
      next: (response: { message: string }) => {
        this.isVerifying = false;
        this.verificationSuccess = true;
        console.log('Email verified successfully:', response);
        
        this.snackBar.open('Email verified successfully!', 'Close', {
          duration: 5000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error: any) => {
        this.isVerifying = false;
        this.verificationError = true;
        console.error('Email verification error:', error);
        
        // Set appropriate error message based on error type
        if (error.status === 400) {
          this.errorMessage = 'Invalid verification token.';
        } else if (error.status === 410) {
          this.errorMessage = 'Verification link has expired. Please request a new one.';
        } else if (error.status === 409) {
          this.errorMessage = 'Email is already verified.';
        } else {
          this.errorMessage = 'Verification failed. Please try again or contact support.';
        }
      }
    });
  }

  resendVerification(): void {
    this.isResending = true;
    
    // TODO: Get user email from current user or ask for it
    // For now, we'll use a placeholder method
    this.authService.resendVerificationEmail().subscribe({
      next: (response: { message: string }) => {
        this.isResending = false;
        this.snackBar.open('Verification email sent! Please check your inbox.', 'Close', {
          duration: 5000,
          panelClass: ['success-snackbar']
        });
        console.log('Verification email resent:', response);
      },
      error: (error: any) => {
        this.isResending = false;
        console.error('Resend verification error:', error);
        
        let errorMessage = 'Failed to send verification email. Please try again.';
        if (error.status === 429) {
          errorMessage = 'Too many requests. Please wait before trying again.';
        } else if (error.status === 409) {
          errorMessage = 'Email is already verified.';
        }
        
        this.snackBar.open(errorMessage, 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}