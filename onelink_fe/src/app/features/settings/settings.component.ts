import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  defaultView: 'grid' | 'list';
  itemsPerPage: number;
  autoSave: boolean;
  showPreview: boolean;
  compactMode: boolean;
  notifications: {
    desktop: boolean;
    email: boolean;
    push: boolean;
  };
  privacy: {
    analytics: boolean;
    crashReports: boolean;
    usageData: boolean;
  };
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="settings-container">
      <div class="settings-header">
        <h1>Settings</h1>
        <p>Customize your OneLink experience</p>
      </div>

      <div class="settings-content">
        <!-- Appearance Settings -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>palette</mat-icon>
            <mat-card-title>Appearance</mat-card-title>
            <mat-card-subtitle>Customize the look and feel</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <form [formGroup]="appearanceForm">
              <div class="setting-row">
                <div class="setting-info">
                  <h3>Theme</h3>
                  <p>Choose your preferred color scheme</p>
                </div>
                <mat-form-field appearance="outline">
                  <mat-select formControlName="theme">
                    <mat-option value="light">Light</mat-option>
                    <mat-option value="dark">Dark</mat-option>
                    <mat-option value="auto">Auto (System)</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Language</h3>
                  <p>Select your preferred language</p>
                </div>
                <mat-form-field appearance="outline">
                  <mat-select formControlName="language">
                    <mat-option value="en">English</mat-option>
                    <mat-option value="es">Español</mat-option>
                    <mat-option value="fr">Français</mat-option>
                    <mat-option value="de">Deutsch</mat-option>
                    <mat-option value="zh">中文</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Compact Mode</h3>
                  <p>Use a more compact layout to fit more content</p>
                </div>
                <mat-slide-toggle formControlName="compactMode"></mat-slide-toggle>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Display Settings -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>view_module</mat-icon>
            <mat-card-title>Display</mat-card-title>
            <mat-card-subtitle>Configure how content is displayed</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <form [formGroup]="displayForm">
              <div class="setting-row">
                <div class="setting-info">
                  <h3>Default View</h3>
                  <p>Choose how links and collections are displayed by default</p>
                </div>
                <mat-form-field appearance="outline">
                  <mat-select formControlName="defaultView">
                    <mat-option value="grid">Grid View</mat-option>
                    <mat-option value="list">List View</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Items Per Page</h3>
                  <p>Number of items to show per page</p>
                </div>
                <mat-form-field appearance="outline">
                  <mat-select formControlName="itemsPerPage">
                    <mat-option value="10">10</mat-option>
                    <mat-option value="20">20</mat-option>
                    <mat-option value="50">50</mat-option>
                    <mat-option value="100">100</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Show Link Preview</h3>
                  <p>Display link previews when hovering over links</p>
                </div>
                <mat-slide-toggle formControlName="showPreview"></mat-slide-toggle>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Behavior Settings -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>settings</mat-icon>
            <mat-card-title>Behavior</mat-card-title>
            <mat-card-subtitle>Configure application behavior</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <form [formGroup]="behaviorForm">
              <div class="setting-row">
                <div class="setting-info">
                  <h3>Auto Save</h3>
                  <p>Automatically save changes as you type</p>
                </div>
                <mat-slide-toggle formControlName="autoSave"></mat-slide-toggle>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Notification Settings -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>notifications</mat-icon>
            <mat-card-title>Notifications</mat-card-title>
            <mat-card-subtitle>Manage your notification preferences</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <form [formGroup]="notificationForm">
              <div class="setting-row">
                <div class="setting-info">
                  <h3>Desktop Notifications</h3>
                  <p>Show desktop notifications for important updates</p>
                </div>
                <mat-slide-toggle formControlName="desktop"></mat-slide-toggle>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Email Notifications</h3>
                  <p>Receive email notifications about your account</p>
                </div>
                <mat-slide-toggle formControlName="email"></mat-slide-toggle>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Push Notifications</h3>
                  <p>Receive push notifications on mobile devices</p>
                </div>
                <mat-slide-toggle formControlName="push"></mat-slide-toggle>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Privacy Settings -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>privacy_tip</mat-icon>
            <mat-card-title>Privacy</mat-card-title>
            <mat-card-subtitle>Control your privacy and data sharing</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <form [formGroup]="privacyForm">
              <div class="setting-row">
                <div class="setting-info">
                  <h3>Analytics</h3>
                  <p>Help improve OneLink by sharing anonymous usage analytics</p>
                </div>
                <mat-slide-toggle formControlName="analytics"></mat-slide-toggle>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Crash Reports</h3>
                  <p>Automatically send crash reports to help fix bugs</p>
                </div>
                <mat-slide-toggle formControlName="crashReports"></mat-slide-toggle>
              </div>

              <mat-divider></mat-divider>

              <div class="setting-row">
                <div class="setting-info">
                  <h3>Usage Data</h3>
                  <p>Share usage data to help improve features</p>
                </div>
                <mat-slide-toggle formControlName="usageData"></mat-slide-toggle>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Data Management -->
        <mat-card class="settings-card">
          <mat-card-header>
            <mat-icon mat-card-avatar>storage</mat-icon>
            <mat-card-title>Data Management</mat-card-title>
            <mat-card-subtitle>Import, export, and manage your data</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <div class="data-actions">
              <button mat-stroked-button (click)="exportData()">
                <mat-icon>download</mat-icon>
                Export Data
              </button>
              
              <button mat-stroked-button (click)="importData()">
                <mat-icon>upload</mat-icon>
                Import Data
              </button>
              
              <button mat-stroked-button color="warn" (click)="clearCache()">
                <mat-icon>clear_all</mat-icon>
                Clear Cache
              </button>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Danger Zone -->
        <mat-card class="settings-card danger-zone">
          <mat-card-header>
            <mat-icon mat-card-avatar color="warn">warning</mat-icon>
            <mat-card-title>Danger Zone</mat-card-title>
            <mat-card-subtitle>Irreversible actions</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <div class="danger-actions">
              <button mat-stroked-button color="warn" (click)="deleteAllData()">
                <mat-icon>delete_forever</mat-icon>
                Delete All Data
              </button>
              
              <button mat-stroked-button color="warn" (click)="deleteAccount()">
                <mat-icon>person_remove</mat-icon>
                Delete Account
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Save Button -->
      <div class="save-section">
        <button mat-raised-button color="primary" (click)="saveAllSettings()" [disabled]="isSaving">
          <mat-icon>save</mat-icon>
          {{ isSaving ? 'Saving...' : 'Save All Settings' }}
        </button>
        <button mat-button (click)="resetToDefaults()">
          Reset to Defaults
        </button>
      </div>
    </div>
  `,
  styles: [`
    .settings-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }

    .settings-header {
      margin-bottom: 32px;
    }

    .settings-header h1 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .settings-header p {
      margin: 0;
      color: #666;
    }

    .settings-content {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .settings-card {
      overflow: visible;
    }

    .settings-card.danger-zone {
      border: 1px solid #f44336;
    }

    .setting-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      min-height: 60px;
    }

    .setting-info {
      flex: 1;
      margin-right: 16px;
    }

    .setting-info h3 {
      margin: 0 0 4px 0;
      color: #333;
      font-size: 1rem;
      font-weight: 500;
    }

    .setting-info p {
      margin: 0;
      color: #666;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .setting-row mat-form-field {
      min-width: 150px;
    }

    .data-actions,
    .danger-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .data-actions button,
    .danger-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .save-section {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #e0e0e0;
      display: flex;
      gap: 12px;
      justify-content: center;
    }

    .save-section button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .setting-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        min-height: auto;
      }
      
      .setting-info {
        margin-right: 0;
      }
      
      .setting-row mat-form-field {
        width: 100%;
        min-width: unset;
      }
      
      .data-actions,
      .danger-actions {
        flex-direction: column;
      }
      
      .save-section {
        flex-direction: column;
      }
    }
  `]
})
export class SettingsComponent implements OnInit {
  appearanceForm: FormGroup;
  displayForm: FormGroup;
  behaviorForm: FormGroup;
  notificationForm: FormGroup;
  privacyForm: FormGroup;
  
  isSaving = false;
  settings: AppSettings = {
    theme: 'light',
    language: 'en',
    defaultView: 'grid',
    itemsPerPage: 20,
    autoSave: true,
    showPreview: true,
    compactMode: false,
    notifications: {
      desktop: true,
      email: true,
      push: false
    },
    privacy: {
      analytics: true,
      crashReports: true,
      usageData: false
    }
  };

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.appearanceForm = this.fb.group({
      theme: [this.settings.theme],
      language: [this.settings.language],
      compactMode: [this.settings.compactMode]
    });

    this.displayForm = this.fb.group({
      defaultView: [this.settings.defaultView],
      itemsPerPage: [this.settings.itemsPerPage],
      showPreview: [this.settings.showPreview]
    });

    this.behaviorForm = this.fb.group({
      autoSave: [this.settings.autoSave]
    });

    this.notificationForm = this.fb.group({
      desktop: [this.settings.notifications.desktop],
      email: [this.settings.notifications.email],
      push: [this.settings.notifications.push]
    });

    this.privacyForm = this.fb.group({
      analytics: [this.settings.privacy.analytics],
      crashReports: [this.settings.privacy.crashReports],
      usageData: [this.settings.privacy.usageData]
    });
  }

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    // TODO: Load settings from API or local storage
    // For now, using default settings
    console.log('Loading settings...');
  }

  saveAllSettings(): void {
    this.isSaving = true;
    
    // Collect all form values
    const allSettings = {
      ...this.appearanceForm.value,
      ...this.displayForm.value,
      ...this.behaviorForm.value,
      notifications: this.notificationForm.value,
      privacy: this.privacyForm.value
    };

    // TODO: Save settings to API
    console.log('Saving settings:', allSettings);
    
    setTimeout(() => {
      this.isSaving = false;
      this.snackBar.open('Settings saved successfully!', 'Close', {
        duration: 3000
      });
    }, 1000);
  }

  resetToDefaults(): void {
    // Reset all forms to default values
    this.appearanceForm.reset({
      theme: 'light',
      language: 'en',
      compactMode: false
    });

    this.displayForm.reset({
      defaultView: 'grid',
      itemsPerPage: 20,
      showPreview: true
    });

    this.behaviorForm.reset({
      autoSave: true
    });

    this.notificationForm.reset({
      desktop: true,
      email: true,
      push: false
    });

    this.privacyForm.reset({
      analytics: true,
      crashReports: true,
      usageData: false
    });

    this.snackBar.open('Settings reset to defaults', 'Close', {
      duration: 3000
    });
  }

  exportData(): void {
    // TODO: Implement data export functionality
    console.log('Exporting data...');
    this.snackBar.open('Data export started', 'Close', {
      duration: 3000
    });
  }

  importData(): void {
    // TODO: Implement data import functionality
    console.log('Importing data...');
    this.snackBar.open('Data import started', 'Close', {
      duration: 3000
    });
  }

  clearCache(): void {
    // TODO: Implement cache clearing
    console.log('Clearing cache...');
    this.snackBar.open('Cache cleared successfully', 'Close', {
      duration: 3000
    });
  }

  deleteAllData(): void {
    // TODO: Implement confirmation dialog and data deletion
    console.log('Delete all data requested');
  }

  deleteAccount(): void {
    // TODO: Implement confirmation dialog and account deletion
    console.log('Delete account requested');
  }
}