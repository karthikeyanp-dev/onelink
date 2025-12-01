import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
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
  selector: 'app-register',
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
            <mat-card-title class="auth-title">Create Account</mat-card-title>
            <mat-card-subtitle class="auth-subtitle">Join OneLink and start connecting</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content class="auth-content">
            <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form">
              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Full Name</mat-label>
                  <input matInput type="text" formControlName="name" placeholder="Enter your full name" autocomplete="name">
                  <mat-icon matSuffix class="field-icon">person</mat-icon>
                  <mat-error *ngIf="registerForm.get('name')?.hasError('required')">
                    Full name is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('name')?.hasError('minlength')">
                    Name must be at least 2 characters
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Email Address</mat-label>
                  <input matInput type="email" formControlName="email" placeholder="Enter your email" autocomplete="email">
                  <mat-icon matSuffix class="field-icon">email</mat-icon>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('email')">
                    Please enter a valid email address
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" placeholder="Create a password" autocomplete="new-password">
                  <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" type="button" class="password-toggle">
                    <mat-icon class="field-icon">{{hidePassword ? 'visibility_off' : 'visibility'}}</mat-icon>
                  </button>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                    Password must be at least 8 characters
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('pattern')">
                    Password must contain uppercase, lowercase, number and special character
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field-wrapper">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Confirm Password</mat-label>
                  <input matInput [type]="hideConfirmPassword ? 'password' : 'text'" formControlName="confirmPassword" placeholder="Confirm your password" autocomplete="new-password">
                  <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" type="button" class="password-toggle">
                    <mat-icon class="field-icon">{{hideConfirmPassword ? 'visibility_off' : 'visibility'}}</mat-icon>
                  </button>
                  <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                    Please confirm your password
                  </mat-error>
                  <mat-error *ngIf="registerForm.hasError('passwordMismatch') && !registerForm.get('confirmPassword')?.hasError('required')">
                    Passwords do not match
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="password-strength" *ngIf="registerForm.get('password')?.value">
                <div class="strength-indicator">
                  <div class="strength-bar" [class]="getPasswordStrength()"></div>
                </div>
                <span class="strength-text">Password strength: {{getPasswordStrengthText()}}</span>
              </div>

              <div class="form-actions">
                <button mat-raised-button color="primary" type="submit" [disabled]="registerForm.invalid || isLoading" class="auth-button">
                  <span *ngIf="!isLoading" class="button-content">
                    <mat-icon class="button-icon">person_add</mat-icon>
                    Create Account
                  </span>
                  <span *ngIf="isLoading" class="button-loading">
                    <mat-spinner diameter="20" class="button-spinner"></mat-spinner>
                    Creating Account...
                  </span>
                </button>
              </div>
            </form>
          </mat-card-content>
          
          <mat-card-actions class="auth-actions">
            <div class="auth-links">
              <div class="divider">
                <span class="divider-text">Already have an account?</span>
              </div>
              <a routerLink="/login" mat-stroked-button class="login-button">
                <mat-icon class="button-icon">login</mat-icon>
                Sign In Instead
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

    .password-toggle {
      color: #666;
    }

    .password-toggle:hover {
      color: #333;
    }

    .password-strength {
      margin-top: -12px;
      margin-bottom: 8px;
    }

    .strength-indicator {
      width: 100%;
      height: 4px;
      background: #e0e0e0;
      border-radius: 2px;
      overflow: hidden;
      margin-bottom: 8px;
    }

    .strength-bar {
      height: 100%;
      transition: all 0.3s ease;
      border-radius: 2px;
    }

    .strength-bar.weak {
      width: 25%;
      background: #f44336;
    }

    .strength-bar.fair {
      width: 50%;
      background: #ff9800;
    }

    .strength-bar.good {
      width: 75%;
      background: #2196f3;
    }

    .strength-bar.strong {
      width: 100%;
      background: #4caf50;
    }

    .strength-text {
      font-size: 0.75rem;
      color: #666;
      font-weight: 500;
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

      .strength-text {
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
    }
  `]
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), this.passwordStrengthValidator]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });

    // Watch password changes for strength indicator
    this.registerForm.get('password')?.valueChanges.subscribe(password => {
      this.updatePasswordStrength(password || '');
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  passwordStrengthValidator(control: AbstractControl) {
    const password = control.value;
    if (!password) return null;

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumeric = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const valid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;
    if (!valid) {
      return { pattern: true };
    }
    return null;
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.hideConfirmPassword = !this.hideConfirmPassword;
  }

  getPasswordStrength(): string {
    const password = this.registerForm.get('password')?.value || '';
    if (!password) return 'weak';

    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^\w\s]/.test(password)) score++;

    if (score <= 2) return 'weak';
    if (score === 3) return 'fair';
    if (score === 4) return 'good';
    return 'strong';
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    switch (strength) {
      case 'weak': return 'Weak';
      case 'fair': return 'Fair';
      case 'good': return 'Good';
      case 'strong': return 'Strong';
      default: return 'Weak';
    }
  }

  updatePasswordStrength(password: string): void {
    // This method is called from ngOnInit but the actual logic is in getPasswordStrength
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const { name, email, password } = this.registerForm.value;
      
      this.authService.register({ 
        email, 
        password, 
        username: email.split('@')[0], // Using email as username for now
        displayName: name 
      }).subscribe({
        next: () => {
          this.snackBar.open('Registration successful! Welcome to OneLink!', 'Close', {
            duration: 4000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error('Registration failed:', error);
          
          let errorMessage = 'Registration failed. Please try again.';
          
          if (error.status === 400) {
            errorMessage = error.error?.message || 'Invalid registration data. Please check your information.';
          } else if (error.status === 409) {
            errorMessage = 'An account with this email already exists.';
          } else if (error.status === 0) {
            errorMessage = 'Unable to connect to server. Please check your internet connection.';
          }
          
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
          
          this.isLoading = false;
        },
        complete: () => {
          this.isLoading = false;
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
      
      this.snackBar.open('Please fill in all required fields correctly', 'Close', {
        duration: 4000,
        panelClass: ['error-snackbar']
      });
    }
  }
}