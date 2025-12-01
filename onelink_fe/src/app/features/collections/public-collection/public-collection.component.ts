import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';

interface PublicLink {
  id: string;
  title: string;
  url: string;
  description?: string;
  favicon?: string;
  tags: string[];
  addedAt: Date;
  clickCount: number;
}

interface PublicCollection {
  id: string;
  name: string;
  description: string;
  owner: {
    name: string;
    avatar?: string;
  };
  links: PublicLink[];
  tags: string[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  viewCount: number;
  linkCount: number;
}

@Component({
  selector: 'app-public-collection',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatDividerModule
  ],
  template: `
    <div class="public-collection-container">
      <!-- Loading State -->
      <div *ngIf="isLoading" class="loading-container">
        <mat-spinner diameter="60"></mat-spinner>
        <p>Loading collection...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !isLoading" class="error-container">
        <mat-icon class="error-icon">error_outline</mat-icon>
        <h2>Collection Not Found</h2>
        <p>{{ error }}</p>
        <button mat-raised-button color="primary" routerLink="/">
          <mat-icon>home</mat-icon>
          Go Home
        </button>
      </div>

      <!-- Collection Content -->
      <div *ngIf="collection && !isLoading" class="collection-content">
        <!-- Collection Header -->
        <div class="collection-header">
          <div class="header-main">
            <div class="collection-info">
              <h1>{{ collection.name }}</h1>
              <p class="collection-description">{{ collection.description }}</p>
              
              <div class="collection-meta">
                <div class="owner-info">
                  <mat-icon>person</mat-icon>
                  <span>{{ collection.owner.name }}</span>
                </div>
                <div class="stats">
                  <span class="stat">
                    <mat-icon>link</mat-icon>
                    {{ collection.linkCount }} links
                  </span>
                  <span class="stat">
                    <mat-icon>visibility</mat-icon>
                    {{ collection.viewCount }} views
                  </span>
                  <span class="stat">
                    <mat-icon>schedule</mat-icon>
                    Updated {{ getRelativeTime(collection.updatedAt) }}
                  </span>
                </div>
              </div>
              
              <div class="collection-tags" *ngIf="collection.tags.length > 0">
                <mat-chip-set>
                  <mat-chip *ngFor="let tag of collection.tags">{{ tag }}</mat-chip>
                </mat-chip-set>
              </div>
            </div>
            
            <div class="header-actions">
              <button mat-stroked-button (click)="copyCollectionUrl()" matTooltip="Copy collection URL">
                <mat-icon>share</mat-icon>
                Share
              </button>
              <button mat-raised-button color="primary" (click)="forkCollection()" matTooltip="Create a copy in your account">
                <mat-icon>content_copy</mat-icon>
                Fork Collection
              </button>
            </div>
          </div>
        </div>

        <mat-divider></mat-divider>

        <!-- Links Grid -->
        <div class="links-section">
          <div class="section-header">
            <h2>Links ({{ collection.links.length }})</h2>
            <div class="view-options">
              <button mat-icon-button 
                      [class.active]="viewMode === 'grid'"
                      (click)="setViewMode('grid')"
                      matTooltip="Grid view">
                <mat-icon>grid_view</mat-icon>
              </button>
              <button mat-icon-button 
                      [class.active]="viewMode === 'list'"
                      (click)="setViewMode('list')"
                      matTooltip="List view">
                <mat-icon>view_list</mat-icon>
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div *ngIf="collection.links.length === 0" class="empty-state">
            <mat-icon class="empty-icon">link_off</mat-icon>
            <h3>No Links Yet</h3>
            <p>This collection doesn't have any links yet.</p>
          </div>

          <!-- Links Grid View -->
          <div *ngIf="collection.links.length > 0 && viewMode === 'grid'" class="links-grid">
            <mat-card *ngFor="let link of collection.links" class="link-card" (click)="openLink(link)">
              <mat-card-header>
                <div class="link-favicon" mat-card-avatar>
                  <img *ngIf="link.favicon" [src]="link.favicon" [alt]="link.title" onerror="this.style.display='none'">
                  <mat-icon *ngIf="!link.favicon">link</mat-icon>
                </div>
                <mat-card-title>{{ link.title }}</mat-card-title>
                <mat-card-subtitle>{{ getDomain(link.url) }}</mat-card-subtitle>
              </mat-card-header>
              
              <mat-card-content>
                <p *ngIf="link.description" class="link-description">{{ link.description }}</p>
                <div class="link-tags" *ngIf="link.tags.length > 0">
                  <mat-chip-set>
                    <mat-chip *ngFor="let tag of link.tags.slice(0, 3)">{{ tag }}</mat-chip>
                    <span *ngIf="link.tags.length > 3" class="more-tags">+{{ link.tags.length - 3 }}</span>
                  </mat-chip-set>
                </div>
              </mat-card-content>
              
              <mat-card-actions>
                <div class="link-stats">
                  <span class="stat">
                    <mat-icon>visibility</mat-icon>
                    {{ link.clickCount }}
                  </span>
                  <span class="stat">
                    <mat-icon>schedule</mat-icon>
                    {{ getRelativeTime(link.addedAt) }}
                  </span>
                </div>
                <div class="link-actions">
                  <button mat-icon-button (click)="copyLink(link, $event)" matTooltip="Copy link">
                    <mat-icon>content_copy</mat-icon>
                  </button>
                  <button mat-icon-button (click)="openLink(link)" matTooltip="Open link">
                    <mat-icon>open_in_new</mat-icon>
                  </button>
                </div>
              </mat-card-actions>
            </mat-card>
          </div>

          <!-- Links List View -->
          <div *ngIf="collection.links.length > 0 && viewMode === 'list'" class="links-list">
            <mat-card *ngFor="let link of collection.links" class="link-item">
              <div class="link-content" (click)="openLink(link)">
                <div class="link-favicon">
                  <img *ngIf="link.favicon" [src]="link.favicon" [alt]="link.title" onerror="this.style.display='none'">
                  <mat-icon *ngIf="!link.favicon">link</mat-icon>
                </div>
                <div class="link-info">
                  <h3>{{ link.title }}</h3>
                  <p class="link-url">{{ link.url }}</p>
                  <p *ngIf="link.description" class="link-description">{{ link.description }}</p>
                  <div class="link-meta">
                    <span class="stat">
                      <mat-icon>visibility</mat-icon>
                      {{ link.clickCount }} views
                    </span>
                    <span class="stat">
                      <mat-icon>schedule</mat-icon>
                      {{ getRelativeTime(link.addedAt) }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="link-actions">
                <button mat-icon-button (click)="copyLink(link, $event)" matTooltip="Copy link">
                  <mat-icon>content_copy</mat-icon>
                </button>
                <button mat-icon-button (click)="openLink(link)" matTooltip="Open link">
                  <mat-icon>open_in_new</mat-icon>
                </button>
              </div>
            </mat-card>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .public-collection-container {
      min-height: 100vh;
      background: #f5f5f5;
    }

    .loading-container,
    .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      text-align: center;
      gap: 16px;
    }

    .error-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #f44336;
    }

    .collection-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }

    .collection-header {
      background: white;
      border-radius: 12px;
      padding: 32px;
      margin-bottom: 24px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .header-main {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
    }

    .collection-info {
      flex: 1;
    }

    .collection-info h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 600;
      color: #333;
    }

    .collection-description {
      margin: 0 0 16px 0;
      color: #666;
      font-size: 1.1rem;
      line-height: 1.6;
    }

    .collection-meta {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 16px;
    }

    .owner-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
    }

    .stats {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
    }

    .stat {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #666;
      font-size: 0.9rem;
    }

    .stat mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .collection-tags {
      margin-top: 16px;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      flex-shrink: 0;
    }

    .header-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .links-section {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .section-header h2 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
      color: #333;
    }

    .view-options {
      display: flex;
      gap: 4px;
    }

    .view-options button.active {
      background: #e3f2fd;
      color: #1976d2;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .links-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }

    .link-card {
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: fit-content;
    }

    .link-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .link-favicon {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f5f5f5;
      border-radius: 8px;
    }

    .link-favicon img {
      width: 24px;
      height: 24px;
      border-radius: 4px;
    }

    .link-favicon mat-icon {
      color: #666;
    }

    .link-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.4;
      margin: 8px 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .link-tags {
      margin-top: 8px;
    }

    .more-tags {
      color: #666;
      font-size: 0.8rem;
      margin-left: 8px;
    }

    .link-card mat-card-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 16px;
    }

    .link-stats {
      display: flex;
      gap: 16px;
    }

    .link-actions {
      display: flex;
      gap: 4px;
    }

    .links-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .link-item {
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 16px;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .link-item:hover {
      background-color: #f8f9fa;
    }

    .link-content {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
    }

    .link-info {
      flex: 1;
    }

    .link-info h3 {
      margin: 0 0 4px 0;
      font-size: 1rem;
      font-weight: 500;
      color: #333;
    }

    .link-url {
      margin: 0 0 4px 0;
      color: #1976d2;
      font-size: 0.9rem;
      text-decoration: none;
    }

    .link-meta {
      display: flex;
      gap: 16px;
      margin-top: 8px;
    }

    @media (max-width: 768px) {
      .collection-content {
        padding: 16px;
      }
      
      .collection-header {
        padding: 24px;
      }
      
      .header-main {
        flex-direction: column;
        align-items: stretch;
      }
      
      .header-actions {
        justify-content: flex-start;
      }
      
      .stats {
        gap: 16px;
      }
      
      .links-grid {
        grid-template-columns: 1fr;
      }
      
      .section-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
      
      .link-content {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class PublicCollectionComponent implements OnInit {
  collection: PublicCollection | null = null;
  isLoading = true;
  error: string | null = null;
  viewMode: 'grid' | 'list' = 'grid';
  
  private collectionId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.collectionId = params['id'];
      if (this.collectionId) {
        this.loadCollection();
      } else {
        this.error = 'Invalid collection ID';
        this.isLoading = false;
      }
    });
  }

  loadCollection(): void {
    if (!this.collectionId) return;
    
    this.isLoading = true;
    this.error = null;
    
    // TODO: Replace with actual API call
    setTimeout(() => {
      // Mock data for demonstration
      this.collection = {
        id: this.collectionId!,
        name: 'Web Development Resources',
        description: 'A curated collection of useful web development tools, tutorials, and resources for modern developers.',
        owner: {
          name: 'John Doe',
          avatar: undefined
        },
        links: [
          {
            id: '1',
            title: 'MDN Web Docs',
            url: 'https://developer.mozilla.org',
            description: 'The best resource for web developers with comprehensive documentation.',
            favicon: 'https://developer.mozilla.org/favicon.ico',
            tags: ['documentation', 'reference', 'web'],
            addedAt: new Date('2024-01-15'),
            clickCount: 1250
          },
          {
            id: '2',
            title: 'Angular Documentation',
            url: 'https://angular.io',
            description: 'Official Angular framework documentation and guides.',
            favicon: 'https://angular.io/assets/images/favicons/favicon.ico',
            tags: ['angular', 'framework', 'typescript'],
            addedAt: new Date('2024-01-10'),
            clickCount: 890
          },
          {
            id: '3',
            title: 'CSS-Tricks',
            url: 'https://css-tricks.com',
            description: 'Tips, tricks, and techniques on using CSS.',
            favicon: 'https://css-tricks.com/favicon.ico',
            tags: ['css', 'design', 'frontend'],
            addedAt: new Date('2024-01-08'),
            clickCount: 567
          }
        ],
        tags: ['web-development', 'resources', 'programming'],
        isPublic: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15'),
        viewCount: 2847,
        linkCount: 3
      };
      
      this.isLoading = false;
    }, 1000);
  }

  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  openLink(link: PublicLink): void {
    // TODO: Track click analytics
    window.open(link.url, '_blank');
  }

  copyLink(link: PublicLink, event: Event): void {
    event.stopPropagation();
    navigator.clipboard.writeText(link.url).then(() => {
      this.snackBar.open('Link copied to clipboard!', 'Close', {
        duration: 2000
      });
    }).catch(() => {
      this.snackBar.open('Failed to copy link', 'Close', {
        duration: 2000
      });
    });
  }

  copyCollectionUrl(): void {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      this.snackBar.open('Collection URL copied to clipboard!', 'Close', {
        duration: 2000
      });
    }).catch(() => {
      this.snackBar.open('Failed to copy URL', 'Close', {
        duration: 2000
      });
    });
  }

  forkCollection(): void {
    // TODO: Implement collection forking
    this.snackBar.open('Collection forked to your account!', 'Close', {
      duration: 3000
    });
  }

  getDomain(url: string): string {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  }

  getRelativeTime(date: Date): string {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
  }
}