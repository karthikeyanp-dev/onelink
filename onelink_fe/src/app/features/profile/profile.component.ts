import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AuthService } from '../../core/services/auth.service';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  website?: string;
  location?: string;
  joinedAt: Date;
  stats: {
    totalLinks: number;
    totalCollections: number;
    totalViews: number;
  };
  preferences: {
    emailNotifications: boolean;
    publicProfile: boolean;
    showStats: boolean;
  };
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatTabsModule,
    MatSlideToggleModule
  ],
  template: `
    <div class="profile-container" *ngIf="profile">
      <div class="profile-header">
        <div class="avatar-section">
          <div class="avatar">
            <img *ngIf="profile.avatar; else defaultAvatar" [src]="profile.avatar" [alt]="profile.name">
            <ng-template #defaultAvatar>
              <mat-icon>person</mat-icon>
            </ng-template>
          </div>
          <button mat-stroked-button class="change-avatar-btn">
            <mat-icon>camera_alt</mat-icon>
            Change Photo
          </button>
        </div>
        
        <div class="profile-info">
          <h1>{{ profile.name }}</h1>
          <p class="email">{{ profile.email }}</p>
          <p class="joined-date">Member since {{ profile.joinedAt | date:'MMMM yyyy' }}</p>
          
          <div class="profile-stats">
            <div class="stat">
              <span class="stat-number">{{ profile.stats.totalLinks }}</span>
              <span class="stat-label">Links</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ profile.stats.totalCollections }}</span>
              <span class="stat-label">Collections</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ profile.stats.totalViews }}</span>
              <span class="stat-label">Views</span>
            </div>
          </div>
        </div>
      </div>

      <mat-tab-group class="profile-tabs">
        <mat-tab label="Profile Information">
          <div class="tab-content">
            <mat-card>
              <mat-card-header>
                <mat-card-title>Personal Information</mat-card-title>
                <mat-card-subtitle>Update your profile details</mat-card-subtitle>
              </mat-card-header>
              
              <mat-card-content>
                <form [formGroup]="profileForm" (ngSubmit)="updateProfile()">
                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Full Name</mat-label>
                      <input matInput formControlName="name" required>
                      <mat-error *ngIf="profileForm.get('name')?.hasError('required')">
                        Name is required
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Email</mat-label>
                      <input matInput type="email" formControlName="email" required>
                      <mat-error *ngIf="profileForm.get('email')?.hasError('required')">
                        Email is required
                      </mat-error>
                      <mat-error *ngIf="profileForm.get('email')?.hasError('email')">
                        Please enter a valid email
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Bio</mat-label>
                      <textarea matInput formControlName="bio" rows="3" placeholder="Tell us about yourself"></textarea>
                    </mat-form-field>
                  </div>

                  <div class="form-row">
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-label>Website</mat-label>
                      <input matInput formControlName="website" placeholder="https://yourwebsite.com">
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-label>Location</mat-label>
                      <input matInput formControlName="location" placeholder="City, Country">
                    </mat-form-field>
                  </div>

                  <div class="form-actions">
                    <button mat-raised-button color="primary" type="submit" [disabled]="profileForm.invalid || isUpdating">
                      {{ isUpdating ? 'Updating...' : 'Update Profile' }}
                    </button>
                    <button mat-button type="button" (click)="resetForm()">
                      Reset
                    </button>
                  </div>
                </form>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <mat-tab label="Privacy & Preferences">
          <div class="tab-content">
            <mat-card>
              <mat-card-header>
                <mat-card-title>Privacy Settings</mat-card-title>
                <mat-card-subtitle>Control your privacy and notification preferences</mat-card-subtitle>
              </mat-card-header>
              
              <mat-card-content>
                <form [formGroup]="preferencesForm" (ngSubmit)="updatePreferences()">
                  <div class="preference-item">
                    <div class="preference-info">
                      <h3>Public Profile</h3>
                      <p>Allow others to view your profile and public collections</p>
                    </div>
                    <mat-slide-toggle formControlName="publicProfile"></mat-slide-toggle>
                  </div>

                  <mat-divider></mat-divider>

                  <div class="preference-item">
                    <div class="preference-info">
                      <h3>Show Statistics</h3>
                      <p>Display your link and collection statistics on your public profile</p>
                    </div>
                    <mat-slide-toggle formControlName="showStats"></mat-slide-toggle>
                  </div>

                  <mat-divider></mat-divider>

                  <div class="preference-item">
                    <div class="preference-info">
                      <h3>Email Notifications</h3>
                      <p>Receive email notifications about your account activity</p>
                    </div>
                    <mat-slide-toggle formControlName="emailNotifications"></mat-slide-toggle>
                  </div>

                  <div class="form-actions">
                    <button mat-raised-button color="primary" type="submit" [disabled]="preferencesForm.invalid || isUpdatingPreferences">
                      {{ isUpdatingPreferences ? 'Saving...' : 'Save Preferences' }}
                    </button>
                  </div>
                </form>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <mat-tab label="Security">
          <div class="tab-content">
            <mat-card>
              <mat-card-header>
                <mat-card-title>Change Password</mat-card-title>
                <mat-card-subtitle>Update your account password</mat-card-subtitle>
              </mat-card-header>
              
              <mat-card-content>
                <form [formGroup]="passwordForm" (ngSubmit)="changePassword()">
                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Current Password</mat-label>
                      <input matInput [type]="hideCurrentPassword ? 'password' : 'text'" formControlName="currentPassword" required>
                      <button mat-icon-button matSuffix (click)="hideCurrentPassword = !hideCurrentPassword" type="button">
                        <mat-icon>{{ hideCurrentPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                      </button>
                      <mat-error *ngIf="passwordForm.get('currentPassword')?.hasError('required')">
                        Current password is required
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>New Password</mat-label>
                      <input matInput [type]="hideNewPassword ? 'password' : 'text'" formControlName="newPassword" required>
                      <button mat-icon-button matSuffix (click)="hideNewPassword = !hideNewPassword" type="button">
                        <mat-icon>{{ hideNewPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                      </button>
                      <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('required')">
                        New password is required
                      </mat-error>
                      <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('minlength')">
                        Password must be at least 6 characters
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-row">
                    <mat-form-field appearance="outline" class="full-width">
                      <mat-label>Confirm New Password</mat-label>
                      <input matInput [type]="hideConfirmPassword ? 'password' : 'text'" formControlName="confirmPassword" required>
                      <button mat-icon-button matSuffix (click)="hideConfirmPassword = !hideConfirmPassword" type="button">
                        <mat-icon>{{ hideConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                      </button>
                      <mat-error *ngIf="passwordForm.get('confirmPassword')?.hasError('required')">
                        Please confirm your new password
                      </mat-error>
                      <mat-error *ngIf="passwordForm.hasError('passwordMismatch')">
                        Passwords do not match
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-actions">
                    <button mat-raised-button color="primary" type="submit" [disabled]="passwordForm.invalid || isChangingPassword">
                      {{ isChangingPassword ? 'Changing...' : 'Change Password' }}
                    </button>
                  </div>
                </form>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>

    <div class="loading-state" *ngIf="!profile">
      <mat-icon class="loading-icon">person</mat-icon>
      <p>Loading profile...</p>
    </div>
  `,
  styles: [`
    .profile-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }

    .profile-header {
      display: flex;
      gap: 32px;
      margin-bottom: 32px;
      align-items: flex-start;
    }

    .avatar-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background-color: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #999;
    }

    .change-avatar-btn {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .profile-info {
      flex: 1;
    }

    .profile-info h1 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .email {
      color: #666;
      margin: 0 0 4px 0;
    }

    .joined-date {
      color: #999;
      font-size: 0.875rem;
      margin: 0 0 24px 0;
    }

    .profile-stats {
      display: flex;
      gap: 32px;
    }

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .stat-number {
      font-size: 1.5rem;
      font-weight: bold;
      color: #3f51b5;
    }

    .stat-label {
      color: #666;
      font-size: 0.875rem;
    }

    .profile-tabs {
      margin-top: 24px;
    }

    .tab-content {
      padding: 24px 0;
    }

    .form-row {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .full-width {
      width: 100%;
    }

    .half-width {
      flex: 1;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
    }

    .preference-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
    }

    .preference-info h3 {
      margin: 0 0 4px 0;
      color: #333;
      font-size: 1rem;
    }

    .preference-info p {
      margin: 0;
      color: #666;
      font-size: 0.875rem;
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px;
      color: #666;
    }

    .loading-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
      color: #ccc;
    }

    @media (max-width: 768px) {
      .profile-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      
      .profile-stats {
        justify-content: center;
      }
      
      .form-row {
        flex-direction: column;
      }
      
      .half-width {
        width: 100%;
      }
      
      .preference-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  profile: UserProfile | null = null;
  profileForm: FormGroup;
  preferencesForm: FormGroup;
  passwordForm: FormGroup;
  
  isUpdating = false;
  isUpdatingPreferences = false;
  isChangingPassword = false;
  
  hideCurrentPassword = true;
  hideNewPassword = true;
  hideConfirmPassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      bio: [''],
      website: [''],
      location: ['']
    });

    this.preferencesForm = this.fb.group({
      publicProfile: [false],
      showStats: [true],
      emailNotifications: [true]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    // TODO: Implement actual API call to load user profile
    // For now, using mock data
    this.profile = {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      bio: 'Passionate web developer and link curator. Love sharing useful resources with the community.',
      website: 'https://johndoe.dev',
      location: 'San Francisco, CA',
      joinedAt: new Date('2023-06-15'),
      stats: {
        totalLinks: 42,
        totalCollections: 8,
        totalViews: 1250
      },
      preferences: {
        emailNotifications: true,
        publicProfile: true,
        showStats: true
      }
    };

    // Populate forms with current data
    this.profileForm.patchValue({
      name: this.profile.name,
      email: this.profile.email,
      bio: this.profile.bio,
      website: this.profile.website,
      location: this.profile.location
    });

    this.preferencesForm.patchValue(this.profile.preferences);
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  updateProfile(): void {
    if (this.profileForm.valid) {
      this.isUpdating = true;
      // TODO: Implement actual API call to update profile
      console.log('Updating profile:', this.profileForm.value);
      
      setTimeout(() => {
        this.isUpdating = false;
        // Update local profile data
        if (this.profile) {
          Object.assign(this.profile, this.profileForm.value);
        }
      }, 1000);
    }
  }

  updatePreferences(): void {
    if (this.preferencesForm.valid) {
      this.isUpdatingPreferences = true;
      // TODO: Implement actual API call to update preferences
      console.log('Updating preferences:', this.preferencesForm.value);
      
      setTimeout(() => {
        this.isUpdatingPreferences = false;
        // Update local profile data
        if (this.profile) {
          this.profile.preferences = { ...this.preferencesForm.value };
        }
      }, 1000);
    }
  }

  changePassword(): void {
    if (this.passwordForm.valid) {
      this.isChangingPassword = true;
      // TODO: Implement actual API call to change password
      console.log('Changing password');
      
      setTimeout(() => {
        this.isChangingPassword = false;
        this.passwordForm.reset();
      }, 1000);
    }
  }

  resetForm(): void {
    this.loadProfile();
  }
}