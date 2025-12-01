import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';

interface Link {
  id: string;
  url: string;
  title: string;
  description: string;
  favicon?: string;
  thumbnail?: string;
  tags: string[];
  createdAt: Date;
  clickCount: number;
  isActive: boolean;
}

interface Collection {
  id: string;
  name: string;
  description: string;
  isPublic: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  owner: {
    id: string;
    name: string;
    avatar?: string;
  };
  links: Link[];
  color?: string;
  stats: {
    totalClicks: number;
    totalLinks: number;
    views: number;
  };
}

@Component({
  selector: 'app-collection-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatBadgeModule,
    MatDividerModule
  ],
  template: `
    <div class="collection-detail-container">
      <!-- Loading State -->
      <div *ngIf="isLoading" class="loading-container">
        <mat-spinner diameter="40"></mat-spinner>
        <p>Loading collection...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="!isLoading && !collection" class="error-state">
        <mat-icon class="error-icon">error_outline</mat-icon>
        <h2>Collection Not Found</h2>
        <p>The collection you're looking for doesn't exist or has been removed.</p>
        <button mat-raised-button color="primary" (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
          Go Back
        </button>
      </div>

      <!-- Collection Content -->
      <div *ngIf="!isLoading && collection" class="collection-content">
        <!-- Header -->
        <div class="collection-header">
          <div class="header-main">
            <button mat-icon-button (click)="goBack()" class="back-button">
              <mat-icon>arrow_back</mat-icon>
            </button>
            
            <div class="collection-info">
              <div class="collection-avatar" [style.background-color]="collection.color">
                <mat-icon>collections_bookmark</mat-icon>
              </div>
              
              <div class="collection-details">
                <h1>{{ collection.name }}</h1>
                <p class="collection-description">{{ collection.description || 'No description' }}</p>
                
                <div class="collection-meta">
                  <div class="meta-item">
                    <mat-icon>person</mat-icon>
                    <span>{{ collection.owner.name }}</span>
                  </div>
                  <div class="meta-item">
                    <mat-icon>{{ collection.isPublic ? 'public' : 'lock' }}</mat-icon>
                    <span>{{ collection.isPublic ? 'Public' : 'Private' }}</span>
                  </div>
                  <div class="meta-item">
                    <mat-icon>schedule</mat-icon>
                    <span>Updated {{ getRelativeTime(collection.updatedAt) }}</span>
                  </div>
                </div>
                
                <div class="collection-tags" *ngIf="collection.tags.length > 0">
                  <mat-chip-set>
                    <mat-chip *ngFor="let tag of collection.tags">{{ tag }}</mat-chip>
                  </mat-chip-set>
                </div>
              </div>
            </div>
          </div>
          
          <div class="header-actions">
            <button mat-button (click)="shareCollection()" *ngIf="collection.isPublic">
              <mat-icon>share</mat-icon>
              Share
            </button>
            <button mat-button (click)="editCollection()">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-icon-button [matMenuTriggerFor]="headerMenu">
              <mat-icon>more_vert</mat-icon>
            </button>
            
            <mat-menu #headerMenu="matMenu">
              <button mat-menu-item (click)="duplicateCollection()">
                <mat-icon>content_copy</mat-icon>
                <span>Duplicate</span>
              </button>
              <button mat-menu-item (click)="exportCollection()">
                <mat-icon>download</mat-icon>
                <span>Export</span>
              </button>
              <button mat-menu-item (click)="toggleVisibility()">
                <mat-icon>{{ collection.isPublic ? 'visibility_off' : 'visibility' }}</mat-icon>
                <span>{{ collection.isPublic ? 'Make Private' : 'Make Public' }}</span>
              </button>
              <mat-divider></mat-divider>
              <button mat-menu-item (click)="deleteCollection()" class="delete-action">
                <mat-icon>delete</mat-icon>
                <span>Delete Collection</span>
              </button>
            </mat-menu>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-section">
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">link</mat-icon>
                <div class="stat-info">
                  <div class="stat-value">{{ collection.stats.totalLinks }}</div>
                  <div class="stat-label">Links</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
          
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">mouse</mat-icon>
                <div class="stat-info">
                  <div class="stat-value">{{ collection.stats.totalClicks }}</div>
                  <div class="stat-label">Total Clicks</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
          
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">visibility</mat-icon>
                <div class="stat-info">
                  <div class="stat-value">{{ collection.stats.views }}</div>
                  <div class="stat-label">Views</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Links Section -->
        <div class="links-section">
          <div class="links-header">
            <div class="links-title">
              <h2>Links</h2>
              <mat-badge [matBadge]="filteredLinks.length" matBadgeColor="primary">
                <span></span>
              </mat-badge>
            </div>
            
            <div class="links-actions">
              <button mat-raised-button color="primary" (click)="addLink()">
                <mat-icon>add</mat-icon>
                Add Link
              </button>
            </div>
          </div>
          
          <!-- Search and Filters -->
          <div class="links-filters">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search links</mat-label>
              <input matInput 
                     [formControl]="searchControl"
                     placeholder="Search by title, URL, or description">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="sort-field">
              <mat-label>Sort by</mat-label>
              <mat-select [formControl]="sortControl">
                <mat-option value="created">Date Added</mat-option>
                <mat-option value="title">Title</mat-option>
                <mat-option value="clicks">Click Count</mat-option>
              </mat-select>
            </mat-form-field>
            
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
          
          <!-- Empty State -->
          <div *ngIf="filteredLinks.length === 0 && collection.links.length === 0" class="empty-links-state">
            <mat-icon class="empty-icon">link_off</mat-icon>
            <h3>No Links Yet</h3>
            <p>Start building your collection by adding your first link</p>
            <button mat-raised-button color="primary" (click)="addLink()">
              <mat-icon>add</mat-icon>
              Add First Link
            </button>
          </div>
          
          <!-- No Results State -->
          <div *ngIf="filteredLinks.length === 0 && collection.links.length > 0" class="no-results-state">
            <mat-icon class="no-results-icon">search_off</mat-icon>
            <h3>No links found</h3>
            <p>Try adjusting your search criteria</p>
            <button mat-button (click)="clearSearch()">Clear Search</button>
          </div>
          
          <!-- Links Grid -->
          <div *ngIf="filteredLinks.length > 0 && viewMode === 'grid'" class="links-grid">
            <mat-card *ngFor="let link of filteredLinks" class="link-card">
              <mat-card-header>
                <div class="link-favicon" mat-card-avatar>
                  <img *ngIf="link.favicon" [src]="link.favicon" [alt]="link.title">
                  <mat-icon *ngIf="!link.favicon">link</mat-icon>
                </div>
                <mat-card-title>{{ link.title }}</mat-card-title>
                <mat-card-subtitle>{{ getDomain(link.url) }}</mat-card-subtitle>
                
                <button mat-icon-button [matMenuTriggerFor]="linkMenu" class="menu-button">
                  <mat-icon>more_vert</mat-icon>
                </button>
                
                <mat-menu #linkMenu="matMenu">
                  <button mat-menu-item (click)="openLink(link)">
                    <mat-icon>open_in_new</mat-icon>
                    <span>Open</span>
                  </button>
                  <button mat-menu-item (click)="copyLink(link)">
                    <mat-icon>content_copy</mat-icon>
                    <span>Copy URL</span>
                  </button>
                  <button mat-menu-item (click)="editLink(link)">
                    <mat-icon>edit</mat-icon>
                    <span>Edit</span>
                  </button>
                  <mat-divider></mat-divider>
                  <button mat-menu-item (click)="removeLink(link)" class="delete-action">
                    <mat-icon>delete</mat-icon>
                    <span>Remove</span>
                  </button>
                </mat-menu>
              </mat-card-header>
              
              <mat-card-content (click)="openLink(link)" class="clickable-content">
                <p class="link-description">{{ link.description || 'No description' }}</p>
                
                <div class="link-tags" *ngIf="link.tags.length > 0">
                  <mat-chip-set>
                    <mat-chip *ngFor="let tag of link.tags.slice(0, 3)">{{ tag }}</mat-chip>
                    <span *ngIf="link.tags.length > 3" class="more-tags">+{{ link.tags.length - 3 }}</span>
                  </mat-chip-set>
                </div>
                
                <div class="link-meta">
                  <div class="click-count">
                    <mat-icon>mouse</mat-icon>
                    <span>{{ link.clickCount }} clicks</span>
                  </div>
                  <span class="added-time">Added {{ getRelativeTime(link.createdAt) }}</span>
                </div>
              </mat-card-content>
              
              <mat-card-actions>
                <button mat-button (click)="openLink(link)">
                  <mat-icon>open_in_new</mat-icon>
                  Open
                </button>
                <button mat-button (click)="copyLink(link)">
                  <mat-icon>content_copy</mat-icon>
                  Copy
                </button>
              </mat-card-actions>
            </mat-card>
          </div>
          
          <!-- Links List -->
          <div *ngIf="filteredLinks.length > 0 && viewMode === 'list'" class="links-list">
            <mat-card *ngFor="let link of filteredLinks" class="link-item">
              <div class="link-content" (click)="openLink(link)">
                <div class="link-favicon">
                  <img *ngIf="link.favicon" [src]="link.favicon" [alt]="link.title">
                  <mat-icon *ngIf="!link.favicon">link</mat-icon>
                </div>
                <div class="link-info">
                  <h3>{{ link.title }}</h3>
                  <p class="link-url">{{ link.url }}</p>
                  <p class="link-description">{{ link.description || 'No description' }}</p>
                  <div class="link-meta">
                    <span class="click-count">
                      <mat-icon>mouse</mat-icon>
                      {{ link.clickCount }} clicks
                    </span>
                    <span class="added-time">Added {{ getRelativeTime(link.createdAt) }}</span>
                  </div>
                </div>
              </div>
              <div class="link-actions">
                <button mat-icon-button (click)="openLink(link)" matTooltip="Open">
                  <mat-icon>open_in_new</mat-icon>
                </button>
                <button mat-icon-button (click)="copyLink(link)" matTooltip="Copy">
                  <mat-icon>content_copy</mat-icon>
                </button>
                <button mat-icon-button (click)="editLink(link)" matTooltip="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button [matMenuTriggerFor]="listLinkMenu" matTooltip="More options">
                  <mat-icon>more_vert</mat-icon>
                </button>
                
                <mat-menu #listLinkMenu="matMenu">
                  <button mat-menu-item (click)="removeLink(link)" class="delete-action">
                    <mat-icon>delete</mat-icon>
                    <span>Remove</span>
                  </button>
                </mat-menu>
              </div>
            </mat-card>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .collection-detail-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      gap: 16px;
      color: #666;
    }

    .error-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .error-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
      color: #f44336;
    }

    .error-state h2 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .collection-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
      gap: 24px;
    }

    .header-main {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      flex: 1;
    }

    .back-button {
      margin-top: 8px;
    }

    .collection-info {
      display: flex;
      gap: 16px;
      flex: 1;
    }

    .collection-avatar {
      width: 64px;
      height: 64px;
      background: #1976d2;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      flex-shrink: 0;
    }

    .collection-avatar mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }

    .collection-details h1 {
      margin: 0 0 8px 0;
      color: #333;
      font-size: 2rem;
    }

    .collection-description {
      margin: 0 0 16px 0;
      color: #666;
      font-size: 1.1rem;
      line-height: 1.5;
    }

    .collection-meta {
      display: flex;
      gap: 24px;
      margin-bottom: 16px;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #666;
      font-size: 0.9rem;
    }

    .meta-item mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .header-actions {
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }

    .stats-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    }

    .stat-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .stat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #1976d2;
    }

    .stat-value {
      font-size: 1.8rem;
      font-weight: 600;
      color: #333;
      line-height: 1;
    }

    .stat-label {
      color: #666;
      font-size: 0.9rem;
    }

    .links-section {
      background: white;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .links-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .links-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .links-title h2 {
      margin: 0;
      color: #333;
    }

    .links-filters {
      display: flex;
      gap: 16px;
      align-items: center;
      margin-bottom: 24px;
    }

    .search-field {
      flex: 1;
      max-width: 300px;
    }

    .sort-field {
      min-width: 140px;
    }

    .links-filters button.active {
      background: #e3f2fd;
      color: #1976d2;
    }

    .empty-links-state,
    .no-results-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .empty-icon,
    .no-results-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .empty-links-state h3,
    .no-results-state h3 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .links-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }

    .link-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      position: relative;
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

    .menu-button {
      position: absolute;
      top: 8px;
      right: 8px;
    }

    .clickable-content {
      cursor: pointer;
    }

    .link-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.4;
      margin: 0 0 12px 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .link-tags {
      margin-bottom: 12px;
    }

    .more-tags {
      color: #666;
      font-size: 0.8rem;
      margin-left: 8px;
    }

    .link-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: #666;
    }

    .click-count {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .click-count mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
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
      cursor: pointer;
    }

    .link-info {
      flex: 1;
    }

    .link-info h3 {
      margin: 0 0 4px 0;
      font-size: 1.1rem;
      font-weight: 500;
      color: #333;
    }

    .link-url {
      margin: 0 0 4px 0;
      color: #1976d2;
      font-size: 0.9rem;
      text-decoration: none;
    }

    .link-info .link-description {
      margin: 0 0 8px 0;
    }

    .link-info .link-meta {
      display: flex;
      gap: 16px;
    }

    .link-info .link-meta span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .link-info .link-meta mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .link-actions {
      display: flex;
      gap: 4px;
    }

    .delete-action {
      color: #f44336;
    }

    @media (max-width: 768px) {
      .collection-detail-container {
        padding: 16px;
      }
      
      .collection-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .header-main {
        flex-direction: column;
      }
      
      .collection-info {
        flex-direction: column;
      }
      
      .collection-meta {
        flex-direction: column;
        gap: 8px;
      }
      
      .stats-section {
        grid-template-columns: 1fr;
      }
      
      .links-filters {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-field,
      .sort-field {
        max-width: none;
        min-width: auto;
      }
      
      .links-grid {
        grid-template-columns: 1fr;
      }
      
      .link-content {
        flex-direction: column;
        align-items: flex-start;
      }
      
      .link-info .link-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }
  `]
})
export class CollectionDetailComponent implements OnInit {
  collection: Collection | null = null;
  filteredLinks: Link[] = [];
  isLoading = true;
  viewMode: 'grid' | 'list' = 'grid';
  
  searchControl = new FormControl('');
  sortControl = new FormControl('created');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const collectionId = params['id'];
      if (collectionId) {
        this.loadCollection(collectionId);
      }
    });
    
    this.setupFilters();
  }

  loadCollection(id: string): void {
    this.isLoading = true;
    
    // TODO: Replace with actual API call
    setTimeout(() => {
      // Mock data
      this.collection = {
        id: id,
        name: 'Web Development Resources',
        description: 'A comprehensive collection of web development tools, tutorials, and resources for modern developers.',
        isPublic: true,
        tags: ['development', 'web', 'programming', 'tools'],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15'),
        owner: {
          id: 'user1',
          name: 'John Doe',
          avatar: ''
        },
        color: '#1976d2',
        stats: {
          totalClicks: 1247,
          totalLinks: 25,
          views: 342
        },
        links: [
          {
            id: '1',
            url: 'https://developer.mozilla.org',
            title: 'MDN Web Docs',
            description: 'The best resource for web developers with comprehensive documentation.',
            favicon: 'https://developer.mozilla.org/favicon.ico',
            tags: ['documentation', 'reference'],
            createdAt: new Date('2024-01-01'),
            clickCount: 156,
            isActive: true
          },
          {
            id: '2',
            url: 'https://github.com',
            title: 'GitHub',
            description: 'The world\'s leading software development platform.',
            favicon: 'https://github.com/favicon.ico',
            tags: ['git', 'repository', 'collaboration'],
            createdAt: new Date('2024-01-02'),
            clickCount: 89,
            isActive: true
          },
          {
            id: '3',
            url: 'https://stackoverflow.com',
            title: 'Stack Overflow',
            description: 'The largest online community for programmers to learn and share knowledge.',
            favicon: 'https://stackoverflow.com/favicon.ico',
            tags: ['community', 'questions', 'answers'],
            createdAt: new Date('2024-01-03'),
            clickCount: 234,
            isActive: true
          }
        ]
      };
      
      this.applyFilters();
      this.isLoading = false;
    }, 1000);
  }

  setupFilters(): void {
    this.searchControl.valueChanges.subscribe(() => this.applyFilters());
    this.sortControl.valueChanges.subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    if (!this.collection) return;
    
    let filtered = [...this.collection.links];
    
    // Apply search filter
    const searchTerm = this.searchControl.value?.toLowerCase() || '';
    if (searchTerm) {
      filtered = filtered.filter(link => 
        link.title.toLowerCase().includes(searchTerm) ||
        link.url.toLowerCase().includes(searchTerm) ||
        link.description.toLowerCase().includes(searchTerm) ||
        link.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }
    
    // Apply sorting
    const sortBy = this.sortControl.value;
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'created':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'clicks':
          return b.clickCount - a.clickCount;
        default:
          return 0;
      }
    });
    
    this.filteredLinks = filtered;
  }

  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  goBack(): void {
    this.router.navigate(['/collections']);
  }

  shareCollection(): void {
    if (this.collection && this.collection.isPublic) {
      const url = `${window.location.origin}/public/collection/${this.collection.id}`;
      navigator.clipboard.writeText(url).then(() => {
        this.snackBar.open('Collection URL copied to clipboard!', 'Close', {
          duration: 3000
        });
      });
    }
  }

  editCollection(): void {
    // TODO: Open edit collection dialog
    this.snackBar.open('Edit collection dialog would open here', 'Close', {
      duration: 3000
    });
  }

  duplicateCollection(): void {
    // TODO: Implement collection duplication
    this.snackBar.open('Collection duplicated', 'Close', {
      duration: 3000
    });
  }

  exportCollection(): void {
    // TODO: Implement collection export
    this.snackBar.open('Collection export started', 'Close', {
      duration: 3000
    });
  }

  toggleVisibility(): void {
    if (this.collection) {
      this.collection.isPublic = !this.collection.isPublic;
      const status = this.collection.isPublic ? 'public' : 'private';
      this.snackBar.open(`Collection is now ${status}`, 'Close', {
        duration: 3000
      });
    }
  }

  deleteCollection(): void {
    // TODO: Show confirmation dialog
    this.snackBar.open('Collection deleted', 'Close', {
      duration: 3000
    });
    this.router.navigate(['/collections']);
  }

  addLink(): void {
    // TODO: Open add link dialog
    this.snackBar.open('Add link dialog would open here', 'Close', {
      duration: 3000
    });
  }

  openLink(link: Link): void {
    // Increment click count
    link.clickCount++;
    if (this.collection) {
      this.collection.stats.totalClicks++;
    }
    
    // Open link in new tab
    window.open(link.url, '_blank');
  }

  copyLink(link: Link): void {
    navigator.clipboard.writeText(link.url).then(() => {
      this.snackBar.open('Link copied to clipboard!', 'Close', {
        duration: 3000
      });
    });
  }

  editLink(link: Link): void {
    // TODO: Open edit link dialog
    this.snackBar.open(`Edit link: ${link.title}`, 'Close', {
      duration: 3000
    });
  }

  removeLink(link: Link): void {
    if (this.collection) {
      const index = this.collection.links.findIndex(l => l.id === link.id);
      if (index > -1) {
        this.collection.links.splice(index, 1);
        this.collection.stats.totalLinks--;
        this.applyFilters();
        this.snackBar.open(`Link "${link.title}" removed`, 'Close', {
          duration: 3000
        });
      }
    }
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