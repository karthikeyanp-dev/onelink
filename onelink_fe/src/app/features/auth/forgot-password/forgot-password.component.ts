import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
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
        <!-- Brand Section -->
        <div class="brand-section">
          <div class="brand-logo">
            <mat-icon class="logo-icon">link</mat-icon>
          </div>
          <h1 class="brand-title">OneLink</h1>
          <p class="brand-subtitle">Reset your password</p>
        </div>

        <mat-card class="auth-card" [class.loading]="isLoading">
          <div class="auth-header">
            <h2 class="auth-title">Forgot Password</h2>
            <p class="auth-subtitle">Enter your email to receive reset instructions</p>
          </div>
          
          <div class="auth-content">
            <form [formGroup]="forgotPasswordForm" (ngSubmit)="onSubmit()" class="auth-form" *ngIf="!emailSent">
              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Email Address</mat-label>
                  <input matInput 
                         type="email" 
                         formControlName="email"
                         placeholder="Enter your email address"
                         autocomplete="email">
                  <mat-icon matPrefix class="field-icon">email</mat-icon>
                  <mat-error *ngIf="forgotPasswordForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="forgotPasswordForm.get('email')?.hasError('email')">
                    Please enter a valid email address
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-actions">
                <button mat-raised-button 
                        color="primary" 
                        type="submit" 
                        [disabled]="forgotPasswordForm.invalid || isLoading"
                        class="auth-button">
                  <div class="button-content" *ngIf="!isLoading">
                    <mat-icon class="button-icon">send</mat-icon>
                    Send Reset Link
                  </div>
                  <div class="button-loading" *ngIf="isLoading">
                    <mat-spinner diameter="18" class="button-spinner"></mat-spinner>
                    Sending...
                  </div>
                </button>
              </div>
            </form>

            <!-- Success Message -->
            <div *ngIf="emailSent" class="success-message">
              <mat-icon class="success-icon">mark_email_read</mat-icon>
              <h3>Check Your Email</h3>
              <p>
                We've sent password reset instructions to <strong>{{ submittedEmail }}</strong>.
                Please check your inbox and follow the link to reset your password.
              </p>
              <p class="help-text">
                Didn't receive the email? Check your spam folder or 
                <button mat-button color="primary" (click)="resendEmail()">resend the email</button>.
              </p>
            </div>
          </div>
          
          <div class="auth-actions">
            <div class="auth-links">
              <button mat-stroked-button routerLink="/login" class="login-button">
                <mat-icon class="button-icon">arrow_back</mat-icon>
                Back to Sign In
              </button>
              
              <div class="divider" *ngIf="!emailSent">
                <span class="divider-text">or</span>
              </div>
              
              <button mat-stroked-button routerLink="/register" class="login-button" *ngIf="!emailSent">
                <mat-icon class="button-icon">person_add</mat-icon>
                Create New Account
              </button>
            </div>
          </div>
        </mat-card>
        
        <!-- Help Section -->
        <div class="help-section" *ngIf="!emailSent">
          <h3>Need Help?</h3>
          <ul>
            <li>Make sure you enter the email address associated with your OneLink account</li>
            <li>Check your spam or junk folder if you don't see the email</li>
            <li>The reset link will expire in 24 hours for security reasons</li>
            <li>If you continue to have issues, please contact our support team</li>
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
      max-width: 440px;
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
      gap: 18px;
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

    .login-button {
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

    .login-button:hover {
      border-color: #667eea;
      color: #667eea;
      background: rgba(102, 126, 234, 0.05);
    }

    .success-message {
      text-align: center;
      padding: 24px 0;
    }

    .success-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #4caf50;
      margin-bottom: 16px;
    }

    .success-message h3 {
      margin: 0 0 16px 0;
      color: #333;
      font-size: 1.5rem;
    }

    .success-message p {
      margin: 0 0 16px 0;
      color: #666;
      line-height: 1.6;
    }

    .help-text {
      font-size: 0.9rem;
      color: #888;
    }

    .help-text button {
      padding: 0;
      min-width: auto;
      height: auto;
      line-height: inherit;
      font-size: inherit;
    }

    .help-section {
      margin-top: 24px;
      padding: 24px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      backdrop-filter: blur(10px);
      color: white;
    }

    .help-section h3 {
      margin: 0 0 16px 0;
      font-size: 1.1rem;
      font-weight: 500;
    }

    .help-section ul {
      margin: 0;
      padding-left: 20px;
    }

    .help-section li {
      margin-bottom: 8px;
      line-height: 1.5;
      font-size: 0.9rem;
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

      .divider-text {
        background: rgba(30, 30, 30, 0.95);
        color: #999;
      }

      .login-button {
        border-color: #444;
        color: #ffffff;
      }

      .login-button:hover {
        border-color: #667eea;
        color: #667eea;
      }

      .success-message h3 {
        color: #ffffff;
      }

      .success-message p {
        color: #cccccc;
      }

      .help-text {
        color: #aaaaaa;
      }
    }
  `]
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm: FormGroup;
  isLoading = false;
  emailSent = false;
  submittedEmail = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.forgotPasswordForm.valid && !this.isLoading) {
      this.isLoading = true;
      const email = this.forgotPasswordForm.get('email')?.value;
      this.submittedEmail = email;

      this.authService.forgotPassword(email).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.emailSent = true;
          this.snackBar.open('Password reset instructions sent to your email', 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
          console.log('Password reset email sent:', response);
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Forgot password error:', error);
          
          let errorMessage = 'Failed to send reset email. Please try again.';
          if (error.status === 404) {
            errorMessage = 'No account found with this email address.';
          } else if (error.status === 429) {
            errorMessage = 'Too many requests. Please wait before trying again.';
          } else if (error.status === 0) {
            errorMessage = 'Unable to connect to server. Please check your internet connection.';
          }
          
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else if (!this.forgotPasswordForm.valid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.forgotPasswordForm.controls).forEach(key => {
        this.forgotPasswordForm.get(key)?.markAsTouched();
      });
      
      this.snackBar.open('Please enter a valid email address', 'Close', {
        duration: 4000,
        panelClass: ['error-snackbar']
      });
    }
  }

  resendEmail(): void {
    if (this.submittedEmail) {
      this.isLoading = true;
      
      this.authService.forgotPassword(this.submittedEmail).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.snackBar.open('Reset email sent again. Please check your inbox.', 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
          console.log('Password reset email resent:', response);
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Resend email error:', error);
          
          let errorMessage = 'Failed to resend email. Please try again.';
          
          if (error.status === 429) {
            errorMessage = 'Please wait before requesting another email.';
          } else if (error.status === 0) {
            errorMessage = 'Unable to connect to server. Please check your internet connection.';
          }
          
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
}