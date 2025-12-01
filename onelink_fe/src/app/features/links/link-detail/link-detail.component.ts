import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';

interface LinkDetail {
  id: string;
  title: string;
  url: string;
  description: string;
  favicon: string;
  tags: string[];
  collectionId?: string;
  collectionName?: string;
  isPublic: boolean;
  clickCount: number;
  createdAt: Date;
  updatedAt: Date;
  analytics: {
    dailyClicks: { date: string; clicks: number }[];
    topReferrers: { source: string; clicks: number }[];
    deviceTypes: { type: string; percentage: number }[];
  };
}

@Component({
  selector: 'app-link-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    MatTabsModule
  ],
  template: `
    <div class="link-detail-container" *ngIf="link">
      <div class="link-header">
        <button mat-icon-button (click)="goBack()" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div class="link-info">
          <div class="link-title-section">
            <img [src]="link.favicon" [alt]="link.title" class="favicon">
            <div>
              <h1>{{ link.title }}</h1>
              <a [href]="link.url" target="_blank" class="link-url">
                {{ link.url }}
                <mat-icon>open_in_new</mat-icon>
              </a>
            </div>
          </div>
          <div class="link-actions">
            <button mat-raised-button color="primary" (click)="openLink()">
              <mat-icon>open_in_new</mat-icon>
              Open Link
            </button>
            <button mat-stroked-button [routerLink]="['/links', link.id, 'edit']">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-stroked-button (click)="copyLink()">
              <mat-icon>content_copy</mat-icon>
              Copy
            </button>
          </div>
        </div>
      </div>

      <mat-tab-group class="link-tabs">
        <mat-tab label="Details">
          <div class="tab-content">
            <mat-card class="detail-card">
              <mat-card-header>
                <mat-card-title>Link Information</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="detail-row">
                  <span class="label">Description:</span>
                  <span class="value">{{ link.description || 'No description provided' }}</span>
                </div>
                
                <mat-divider></mat-divider>
                
                <div class="detail-row">
                  <span class="label">Collection:</span>
                  <span class="value" *ngIf="link.collectionName; else noCollection">
                    <mat-icon>folder</mat-icon>
                    {{ link.collectionName }}
                  </span>
                  <ng-template #noCollection>
                    <span class="value muted">Not in any collection</span>
                  </ng-template>
                </div>
                
                <mat-divider></mat-divider>
                
                <div class="detail-row">
                  <span class="label">Visibility:</span>
                  <span class="value">
                    <mat-icon>{{ link.isPublic ? 'public' : 'lock' }}</mat-icon>
                    {{ link.isPublic ? 'Public' : 'Private' }}
                  </span>
                </div>
                
                <mat-divider></mat-divider>
                
                <div class="detail-row">
                  <span class="label">Tags:</span>
                  <div class="value" *ngIf="link.tags.length > 0; else noTags">
                    <mat-chip-set>
                      <mat-chip *ngFor="let tag of link.tags">{{ tag }}</mat-chip>
                    </mat-chip-set>
                  </div>
                  <ng-template #noTags>
                    <span class="value muted">No tags</span>
                  </ng-template>
                </div>
                
                <mat-divider></mat-divider>
                
                <div class="detail-row">
                  <span class="label">Created:</span>
                  <span class="value">{{ link.createdAt | date:'medium' }}</span>
                </div>
                
                <div class="detail-row">
                  <span class="label">Last Updated:</span>
                  <span class="value">{{ link.updatedAt | date:'medium' }}</span>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <mat-tab label="Analytics">
          <div class="tab-content">
            <div class="analytics-grid">
              <mat-card class="analytics-card">
                <mat-card-header>
                  <mat-card-title>Total Clicks</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <div class="stat-number">{{ link.clickCount }}</div>
                  <div class="stat-label">All time clicks</div>
                </mat-card-content>
              </mat-card>

              <mat-card class="analytics-card">
                <mat-card-header>
                  <mat-card-title>This Week</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <div class="stat-number">{{ getWeeklyClicks() }}</div>
                  <div class="stat-label">Clicks this week</div>
                </mat-card-content>
              </mat-card>

              <mat-card class="analytics-card">
                <mat-card-header>
                  <mat-card-title>Top Referrer</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <div class="stat-text">{{ getTopReferrer() }}</div>
                  <div class="stat-label">Most clicks from</div>
                </mat-card-content>
              </mat-card>
            </div>

            <mat-card class="analytics-details">
              <mat-card-header>
                <mat-card-title>Recent Activity</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="activity-list">
                  <div *ngFor="let day of link.analytics.dailyClicks.slice(-7)" class="activity-item">
                    <span class="activity-date">{{ day.date | date:'shortDate' }}</span>
                    <span class="activity-clicks">{{ day.clicks }} clicks</span>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>

    <div class="loading-state" *ngIf="!link">
      <mat-icon class="loading-icon">link</mat-icon>
      <p>Loading link details...</p>
    </div>
  `,
  styles: [`
    .link-detail-container {
      padding: 24px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .link-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 32px;
    }

    .back-button {
      margin-top: 8px;
    }

    .link-info {
      flex: 1;
    }

    .link-title-section {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 16px;
    }

    .favicon {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      margin-top: 4px;
    }

    .link-title-section h1 {
      margin: 0 0 8px 0;
      color: #333;
      font-size: 1.75rem;
    }

    .link-url {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #666;
      text-decoration: none;
      font-size: 0.875rem;
    }

    .link-url:hover {
      color: #3f51b5;
    }

    .link-url mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .link-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .link-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .link-tabs {
      margin-top: 24px;
    }

    .tab-content {
      padding: 24px 0;
    }

    .detail-card {
      margin-bottom: 24px;
    }

    .detail-row {
      display: flex;
      align-items: center;
      padding: 12px 0;
      gap: 16px;
    }

    .detail-row .label {
      font-weight: 500;
      color: #666;
      min-width: 120px;
    }

    .detail-row .value {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .detail-row .value.muted {
      color: #999;
      font-style: italic;
    }

    .detail-row .value mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .analytics-card {
      text-align: center;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: bold;
      color: #3f51b5;
      margin-bottom: 4px;
    }

    .stat-text {
      font-size: 1.25rem;
      font-weight: 500;
      color: #333;
      margin-bottom: 4px;
    }

    .stat-label {
      color: #666;
      font-size: 0.875rem;
    }

    .analytics-details {
      margin-top: 24px;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .activity-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-date {
      color: #666;
    }

    .activity-clicks {
      font-weight: 500;
      color: #333;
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
      .link-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .link-title-section {
        flex-direction: column;
        text-align: center;
      }
      
      .link-actions {
        justify-content: center;
      }
      
      .analytics-grid {
        grid-template-columns: 1fr;
      }
      
      .detail-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      
      .detail-row .label {
        min-width: unset;
        font-weight: 600;
      }
    }
  `]
})
export class LinkDetailComponent implements OnInit {
  link: LinkDetail | null = null;
  linkId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.linkId = this.route.snapshot.paramMap.get('id') || '';
    this.loadLinkDetail();
  }

  loadLinkDetail(): void {
    // TODO: Implement actual API call to load link details
    // For now, using mock data
    this.link = {
      id: this.linkId,
      title: 'Angular Documentation',
      url: 'https://angular.io/docs',
      description: 'Official Angular documentation with comprehensive guides, API reference, and tutorials for building modern web applications.',
      favicon: 'https://angular.io/assets/images/favicons/favicon.ico',
      tags: ['angular', 'documentation', 'frontend', 'typescript'],
      collectionId: 'web-dev',
      collectionName: 'Web Development',
      isPublic: true,
      clickCount: 145,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
      analytics: {
        dailyClicks: [
          { date: '2024-01-15', clicks: 12 },
          { date: '2024-01-16', clicks: 8 },
          { date: '2024-01-17', clicks: 15 },
          { date: '2024-01-18', clicks: 6 },
          { date: '2024-01-19', clicks: 11 },
          { date: '2024-01-20', clicks: 9 },
          { date: '2024-01-21', clicks: 14 }
        ],
        topReferrers: [
          { source: 'Google', clicks: 45 },
          { source: 'Twitter', clicks: 23 },
          { source: 'Direct', clicks: 18 }
        ],
        deviceTypes: [
          { type: 'Desktop', percentage: 65 },
          { type: 'Mobile', percentage: 30 },
          { type: 'Tablet', percentage: 5 }
        ]
      }
    };
  }

  goBack(): void {
    this.router.navigate(['/links']);
  }

  openLink(): void {
    if (this.link) {
      window.open(this.link.url, '_blank');
    }
  }

  copyLink(): void {
    if (this.link) {
      navigator.clipboard.writeText(this.link.url).then(() => {
        // TODO: Show success message
        console.log('Link copied to clipboard');
      });
    }
  }

  getWeeklyClicks(): number {
    if (!this.link) return 0;
    return this.link.analytics.dailyClicks
      .slice(-7)
      .reduce((sum, day) => sum + day.clicks, 0);
  }

  getTopReferrer(): string {
    if (!this.link || this.link.analytics.topReferrers.length === 0) {
      return 'No data';
    }
    return this.link.analytics.topReferrers[0].source;
  }
}