import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  template: `
    <div class="auth-container">
      <div class="auth-wrapper">
        <div class="brand-section">
          <div class="brand-logo">
            <mat-icon class="logo-icon">link</mat-icon>
          </div>
          <h1 class="brand-title">OneLink</h1>
          <p class="brand-subtitle">Connect everything, everywhere</p>
        </div>

        <mat-card class="auth-card" [class.loading]="isLoading">
          <mat-card-header class="auth-header">
            <mat-card-title class="auth-title">Welcome Back</mat-card-title>
            <mat-card-subtitle class="auth-subtitle">Sign in to your account</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content class="auth-content">
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Email Address</mat-label>
                  <input matInput type="email" formControlName="email" placeholder="Enter your email" autocomplete="email">
                  <mat-icon matSuffix class="field-icon">email</mat-icon>
                  <mat-error *ngIf="loginForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="loginForm.get('email')?.hasError('email')">
                    Please enter a valid email address
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" placeholder="Enter your password" autocomplete="current-password">
                  <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" type="button" class="password-toggle">
                    <mat-icon class="field-icon">{{hidePassword ? 'visibility_off' : 'visibility'}}</mat-icon>
                  </button>
                  <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                  <mat-error *ngIf="loginForm.get('password')?.hasError('minlength')">
                    Password must be at least 6 characters
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-actions">
                <button mat-raised-button color="primary" type="submit" [disabled]="loginForm.invalid || isLoading" class="auth-button">
                  <span *ngIf="!isLoading" class="button-content">
                    <mat-icon class="button-icon">login</mat-icon>
                    Sign In
                  </span>
                  <span *ngIf="isLoading" class="button-loading">
                    <mat-spinner diameter="20" class="button-spinner"></mat-spinner>
                    Signing In...
                  </span>
                </button>
              </div>
            </form>
          </mat-card-content>
          
          <mat-card-actions class="auth-actions">
            <div class="auth-links">
              <a routerLink="/forgot-password" mat-button class="link-button forgot-link">
                <mat-icon class="link-icon">help_outline</mat-icon>
                Forgot your password?
              </a>
              <div class="divider">
                <span class="divider-text">or</span>
              </div>
              <a routerLink="/register" mat-stroked-button class="register-button">
                <mat-icon class="button-icon">person_add</mat-icon>
                Create New Account
              </a>
            </div>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      position: relative;
      overflow-x: hidden;
    }

    .auth-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') repeat;
      pointer-events: none;
    }

    .auth-wrapper {
      width: 100%;
      max-width: 420px;
      position: relative;
      z-index: 1;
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
      width: 64px;
      height: 64px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      margin-bottom: 16px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .logo-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: white;
    }

    .brand-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 8px 0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      letter-spacing: -0.02em;
    }

    .brand-subtitle {
      font-size: 1.1rem;
      margin: 0;
      opacity: 0.9;
      font-weight: 300;
    }

    .auth-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 24px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .auth-card.loading {
      pointer-events: none;
      opacity: 0.8;
    }

    .auth-header {
      text-align: center;
      padding: 32px 32px 0;
      background: transparent;
    }

    .auth-title {
      font-size: 1.75rem;
      font-weight: 600;
      color: #1a1a1a;
      margin-bottom: 8px;
    }

    .auth-subtitle {
      color: #666;
      font-size: 1rem;
      font-weight: 400;
    }

    .auth-content {
      padding: 24px 32px;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .form-field-wrapper {
      position: relative;
    }

    .modern-field {
      width: 100%;
    }

    .modern-field .mat-mdc-form-field-subscript-wrapper {
      margin-top: 8px;
    }

    .field-icon {
      color: #666;
      opacity: 0.7;
    }

    .password-toggle {
      color: #666;
    }

    .password-toggle:hover {
      color: #333;
    }

    .form-actions {
      margin-top: 8px;
    }

    .auth-button {
      width: 100%;
      height: 48px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      text-transform: none;
      letter-spacing: 0.02em;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .auth-button:hover:not([disabled]) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
    }

    .auth-button[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .button-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .button-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }

    .button-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .button-spinner {
      color: white;
    }

    .auth-actions {
      padding: 0 32px 32px;
      background: transparent;
    }

    .auth-links {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .link-button {
      color: #666;
      font-size: 0.9rem;
      text-transform: none;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .link-button:hover {
      color: #667eea;
      background: rgba(102, 126, 234, 0.1);
    }

    .forgot-link {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .link-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .divider {
      position: relative;
      width: 100%;
      text-align: center;
      margin: 8px 0;
    }

    .divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #e0e0e0;
    }

    .divider-text {
      background: rgba(255, 255, 255, 0.95);
      padding: 0 16px;
      color: #999;
      font-size: 0.85rem;
      position: relative;
    }

    .register-button {
      width: 100%;
      height: 44px;
      border-radius: 12px;
      font-weight: 500;
      text-transform: none;
      border: 2px solid #e0e0e0;
      color: #333;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .register-button:hover {
      border-color: #667eea;
      color: #667eea;
      background: rgba(102, 126, 234, 0.05);
    }

    /* Mobile Responsive */
    @media (max-width: 480px) {
      .auth-container {
        padding: 12px;
      }

      .brand-title {
        font-size: 2rem;
      }

      .brand-subtitle {
        font-size: 1rem;
      }

      .auth-header {
        padding: 24px 24px 0;
      }

      .auth-content {
        padding: 20px 24px;
      }

      .auth-actions {
        padding: 0 24px 24px;
      }

      .auth-title {
        font-size: 1.5rem;
      }

      .auth-subtitle {
        font-size: 0.9rem;
      }
    }

    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      .auth-card {
        background: rgba(30, 30, 30, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }

      .auth-title {
        color: #ffffff;
      }

      .auth-subtitle {
        color: #cccccc;
      }

      .field-icon {
        color: #cccccc;
      }

      .link-button {
        color: #cccccc;
      }

      .divider-text {
        background: rgba(30, 30, 30, 0.95);
        color: #999;
      }

      .register-button {
        border-color: #444;
        color: #ffffff;
      }

      .register-button:hover {
        border-color: #667eea;
        color: #667eea;
      }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {
    if (this.loginForm.valid && !this.isLoading) {
      this.isLoading = true;
      
      const { email, password } = this.loginForm.value;
      
      this.authService.login({ email, password }).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.snackBar.open('Welcome back! Login successful.', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Login failed:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.status === 401) {
            errorMessage = 'Invalid email or password.';
          } else if (error.status === 403) {
            errorMessage = 'Account not verified. Please check your email.';
          } else if (error.status === 0) {
            errorMessage = 'Unable to connect to server. Please try again later.';
          }
          
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }
}