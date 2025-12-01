import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

interface Collection {
  id: string;
  name: string;
  description: string;
  linkCount: number;
  isPublic: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  thumbnail?: string;
  color?: string;
}

@Component({
  selector: 'app-collections-list',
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
    MatDividerModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="collections-container">
      <!-- Header -->
      <div class="collections-header">
        <div class="header-content">
          <div class="title-section">
            <h1>My Collections</h1>
            <p>Organize your links into collections</p>
          </div>
          <button mat-raised-button color="primary" (click)="createCollection()">
            <mat-icon>add</mat-icon>
            New Collection
          </button>
        </div>
      </div>

      <!-- Filters and Search -->
      <div class="filters-section">
        <div class="search-filters">
          <mat-form-field appearance="outline" class="search-field">
            <mat-label>Search collections</mat-label>
            <input matInput 
                   [formControl]="searchControl"
                   placeholder="Search by name or description">
            <mat-icon matSuffix>search</mat-icon>
          </mat-form-field>
          
          <mat-form-field appearance="outline" class="sort-field">
            <mat-label>Sort by</mat-label>
            <mat-select [formControl]="sortControl">
              <mat-option value="name">Name</mat-option>
              <mat-option value="created">Date Created</mat-option>
              <mat-option value="updated">Last Updated</mat-option>
              <mat-option value="links">Link Count</mat-option>
            </mat-select>
          </mat-form-field>
          
          <mat-form-field appearance="outline" class="filter-field">
            <mat-label>Filter</mat-label>
            <mat-select [formControl]="filterControl">
              <mat-option value="all">All Collections</mat-option>
              <mat-option value="public">Public</mat-option>
              <mat-option value="private">Private</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        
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

      <!-- Loading State -->
      <div *ngIf="isLoading" class="loading-container">
        <mat-spinner diameter="40"></mat-spinner>
        <p>Loading collections...</p>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && filteredCollections.length === 0 && collections.length === 0" class="empty-state">
        <mat-icon class="empty-icon">collections_bookmark</mat-icon>
        <h2>No Collections Yet</h2>
        <p>Create your first collection to start organizing your links</p>
        <button mat-raised-button color="primary" (click)="createCollection()">
          <mat-icon>add</mat-icon>
          Create Collection
        </button>
      </div>

      <!-- No Results State -->
      <div *ngIf="!isLoading && filteredCollections.length === 0 && collections.length > 0" class="no-results-state">
        <mat-icon class="no-results-icon">search_off</mat-icon>
        <h3>No collections found</h3>
        <p>Try adjusting your search or filter criteria</p>
        <button mat-button (click)="clearFilters()">Clear Filters</button>
      </div>

      <!-- Collections Grid -->
      <div *ngIf="!isLoading && filteredCollections.length > 0 && viewMode === 'grid'" class="collections-grid">
        <mat-card *ngFor="let collection of filteredCollections" 
                  class="collection-card"
                  [style.border-left-color]="collection.color">
          <mat-card-header>
            <div class="collection-avatar" mat-card-avatar [style.background-color]="collection.color">
              <mat-icon>collections_bookmark</mat-icon>
            </div>
            <mat-card-title>{{ collection.name }}</mat-card-title>
            <mat-card-subtitle>{{ collection.linkCount }} links</mat-card-subtitle>
            
            <button mat-icon-button [matMenuTriggerFor]="collectionMenu" class="menu-button">
              <mat-icon>more_vert</mat-icon>
            </button>
            
            <mat-menu #collectionMenu="matMenu">
              <button mat-menu-item (click)="editCollection(collection)">
                <mat-icon>edit</mat-icon>
                <span>Edit</span>
              </button>
              <button mat-menu-item (click)="duplicateCollection(collection)">
                <mat-icon>content_copy</mat-icon>
                <span>Duplicate</span>
              </button>
              <button mat-menu-item (click)="shareCollection(collection)" *ngIf="collection.isPublic">
                <mat-icon>share</mat-icon>
                <span>Share</span>
              </button>
              <button mat-menu-item (click)="toggleVisibility(collection)">
                <mat-icon>{{ collection.isPublic ? 'visibility_off' : 'visibility' }}</mat-icon>
                <span>{{ collection.isPublic ? 'Make Private' : 'Make Public' }}</span>
              </button>
              <mat-divider></mat-divider>
              <button mat-menu-item (click)="deleteCollection(collection)" class="delete-action">
                <mat-icon>delete</mat-icon>
                <span>Delete</span>
              </button>
            </mat-menu>
          </mat-card-header>
          
          <mat-card-content (click)="openCollection(collection)" class="clickable-content">
            <p class="collection-description">{{ collection.description || 'No description' }}</p>
            
            <div class="collection-tags" *ngIf="collection.tags.length > 0">
              <mat-chip-set>
                <mat-chip *ngFor="let tag of collection.tags.slice(0, 3)">{{ tag }}</mat-chip>
                <span *ngIf="collection.tags.length > 3" class="more-tags">+{{ collection.tags.length - 3 }}</span>
              </mat-chip-set>
            </div>
            
            <div class="collection-meta">
              <div class="visibility-badge">
                <mat-icon>{{ collection.isPublic ? 'public' : 'lock' }}</mat-icon>
                <span>{{ collection.isPublic ? 'Public' : 'Private' }}</span>
              </div>
              <span class="updated-time">Updated {{ getRelativeTime(collection.updatedAt) }}</span>
            </div>
          </mat-card-content>
          
          <mat-card-actions>
            <button mat-button (click)="openCollection(collection)">
              <mat-icon>open_in_new</mat-icon>
              Open
            </button>
            <button mat-button (click)="editCollection(collection)">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <!-- Collections List -->
      <div *ngIf="!isLoading && filteredCollections.length > 0 && viewMode === 'list'" class="collections-list">
        <mat-card *ngFor="let collection of filteredCollections" class="collection-item">
          <div class="collection-content" (click)="openCollection(collection)">
            <div class="collection-avatar" [style.background-color]="collection.color">
              <mat-icon>collections_bookmark</mat-icon>
            </div>
            <div class="collection-info">
              <h3>{{ collection.name }}</h3>
              <p class="collection-description">{{ collection.description || 'No description' }}</p>
              <div class="collection-meta">
                <span class="link-count">{{ collection.linkCount }} links</span>
                <span class="visibility">
                  <mat-icon>{{ collection.isPublic ? 'public' : 'lock' }}</mat-icon>
                  {{ collection.isPublic ? 'Public' : 'Private' }}
                </span>
                <span class="updated-time">Updated {{ getRelativeTime(collection.updatedAt) }}</span>
              </div>
            </div>
          </div>
          <div class="collection-actions">
            <button mat-icon-button (click)="editCollection(collection)" matTooltip="Edit">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button (click)="shareCollection(collection)" matTooltip="Share" *ngIf="collection.isPublic">
              <mat-icon>share</mat-icon>
            </button>
            <button mat-icon-button [matMenuTriggerFor]="listMenu" matTooltip="More options">
              <mat-icon>more_vert</mat-icon>
            </button>
            
            <mat-menu #listMenu="matMenu">
              <button mat-menu-item (click)="duplicateCollection(collection)">
                <mat-icon>content_copy</mat-icon>
                <span>Duplicate</span>
              </button>
              <button mat-menu-item (click)="toggleVisibility(collection)">
                <mat-icon>{{ collection.isPublic ? 'visibility_off' : 'visibility' }}</mat-icon>
                <span>{{ collection.isPublic ? 'Make Private' : 'Make Public' }}</span>
              </button>
              <mat-divider></mat-divider>
              <button mat-menu-item (click)="deleteCollection(collection)" class="delete-action">
                <mat-icon>delete</mat-icon>
                <span>Delete</span>
              </button>
            </mat-menu>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .collections-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .collections-header {
      margin-bottom: 32px;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
    }

    .title-section h1 {
      margin: 0 0 8px 0;
      color: #333;
      font-size: 2rem;
    }

    .title-section p {
      margin: 0;
      color: #666;
      font-size: 1.1rem;
    }

    .filters-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      gap: 16px;
    }

    .search-filters {
      display: flex;
      gap: 16px;
      flex: 1;
    }

    .search-field {
      flex: 1;
      max-width: 300px;
    }

    .sort-field,
    .filter-field {
      min-width: 140px;
    }

    .view-options {
      display: flex;
      gap: 4px;
    }

    .view-options button.active {
      background: #e3f2fd;
      color: #1976d2;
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

    .empty-state,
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

    .empty-state h2 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .no-results-state h3 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .collections-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }

    .collection-card {
      border-left: 4px solid #1976d2;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      position: relative;
    }

    .collection-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .collection-avatar {
      background: #1976d2;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }

    .menu-button {
      position: absolute;
      top: 8px;
      right: 8px;
    }

    .clickable-content {
      cursor: pointer;
    }

    .collection-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.4;
      margin: 0 0 12px 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .collection-tags {
      margin-bottom: 12px;
    }

    .more-tags {
      color: #666;
      font-size: 0.8rem;
      margin-left: 8px;
    }

    .collection-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: #666;
    }

    .visibility-badge {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .visibility-badge mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .collections-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .collection-item {
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: background-color 0.2s ease;
    }

    .collection-item:hover {
      background-color: #f8f9fa;
    }

    .collection-content {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
      cursor: pointer;
    }

    .collection-info {
      flex: 1;
    }

    .collection-info h3 {
      margin: 0 0 4px 0;
      font-size: 1.1rem;
      font-weight: 500;
      color: #333;
    }

    .collection-info .collection-meta {
      display: flex;
      gap: 16px;
      margin-top: 8px;
    }

    .collection-info .collection-meta span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .collection-info .collection-meta mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .collection-actions {
      display: flex;
      gap: 4px;
    }

    .delete-action {
      color: #f44336;
    }

    @media (max-width: 768px) {
      .collections-container {
        padding: 16px;
      }
      
      .header-content {
        flex-direction: column;
        align-items: stretch;
      }
      
      .filters-section {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-filters {
        flex-direction: column;
      }
      
      .search-field,
      .sort-field,
      .filter-field {
        max-width: none;
        min-width: auto;
      }
      
      .view-options {
        justify-content: center;
      }
      
      .collections-grid {
        grid-template-columns: 1fr;
      }
      
      .collection-content {
        flex-direction: column;
        align-items: flex-start;
      }
      
      .collection-info .collection-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }
  `]
})
export class CollectionsListComponent implements OnInit {
  collections: Collection[] = [];
  filteredCollections: Collection[] = [];
  isLoading = true;
  viewMode: 'grid' | 'list' = 'grid';
  
  searchControl = new FormControl('');
  sortControl = new FormControl('updated');
  filterControl = new FormControl('all');

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadCollections();
    this.setupFilters();
  }

  loadCollections(): void {
    this.isLoading = true;
    
    // TODO: Replace with actual API call
    setTimeout(() => {
      this.collections = [
        {
          id: '1',
          name: 'Web Development',
          description: 'Resources and tools for web development',
          linkCount: 25,
          isPublic: true,
          tags: ['development', 'web', 'programming'],
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-15'),
          color: '#1976d2'
        },
        {
          id: '2',
          name: 'Design Inspiration',
          description: 'Beautiful designs and creative inspiration',
          linkCount: 18,
          isPublic: false,
          tags: ['design', 'inspiration', 'ui'],
          createdAt: new Date('2024-01-05'),
          updatedAt: new Date('2024-01-12'),
          color: '#9c27b0'
        },
        {
          id: '3',
          name: 'Learning Resources',
          description: 'Educational content and tutorials',
          linkCount: 42,
          isPublic: true,
          tags: ['education', 'tutorials', 'learning'],
          createdAt: new Date('2024-01-03'),
          updatedAt: new Date('2024-01-10'),
          color: '#4caf50'
        }
      ];
      
      this.applyFilters();
      this.isLoading = false;
    }, 1000);
  }

  setupFilters(): void {
    // Listen to filter changes
    this.searchControl.valueChanges.subscribe(() => this.applyFilters());
    this.sortControl.valueChanges.subscribe(() => this.applyFilters());
    this.filterControl.valueChanges.subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    let filtered = [...this.collections];
    
    // Apply search filter
    const searchTerm = this.searchControl.value?.toLowerCase() || '';
    if (searchTerm) {
      filtered = filtered.filter(collection => 
        collection.name.toLowerCase().includes(searchTerm) ||
        collection.description.toLowerCase().includes(searchTerm) ||
        collection.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }
    
    // Apply visibility filter
    const visibilityFilter = this.filterControl.value;
    if (visibilityFilter === 'public') {
      filtered = filtered.filter(collection => collection.isPublic);
    } else if (visibilityFilter === 'private') {
      filtered = filtered.filter(collection => !collection.isPublic);
    }
    
    // Apply sorting
    const sortBy = this.sortControl.value;
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'created':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'updated':
          return b.updatedAt.getTime() - a.updatedAt.getTime();
        case 'links':
          return b.linkCount - a.linkCount;
        default:
          return 0;
      }
    });
    
    this.filteredCollections = filtered;
  }

  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.sortControl.setValue('updated');
    this.filterControl.setValue('all');
  }

  createCollection(): void {
    // TODO: Open create collection dialog
    this.snackBar.open('Create collection dialog would open here', 'Close', {
      duration: 3000
    });
  }

  openCollection(collection: Collection): void {
    // TODO: Navigate to collection detail
    console.log('Opening collection:', collection.id);
  }

  editCollection(collection: Collection): void {
    // TODO: Open edit collection dialog
    this.snackBar.open(`Edit collection: ${collection.name}`, 'Close', {
      duration: 3000
    });
  }

  duplicateCollection(collection: Collection): void {
    // TODO: Implement collection duplication
    this.snackBar.open(`Collection "${collection.name}" duplicated`, 'Close', {
      duration: 3000
    });
  }

  shareCollection(collection: Collection): void {
    if (collection.isPublic) {
      const url = `${window.location.origin}/public/collection/${collection.id}`;
      navigator.clipboard.writeText(url).then(() => {
        this.snackBar.open('Collection URL copied to clipboard!', 'Close', {
          duration: 3000
        });
      });
    }
  }

  toggleVisibility(collection: Collection): void {
    collection.isPublic = !collection.isPublic;
    const status = collection.isPublic ? 'public' : 'private';
    this.snackBar.open(`Collection is now ${status}`, 'Close', {
      duration: 3000
    });
  }

  deleteCollection(collection: Collection): void {
    // TODO: Show confirmation dialog
    const index = this.collections.findIndex(c => c.id === collection.id);
    if (index > -1) {
      this.collections.splice(index, 1);
      this.applyFilters();
      this.snackBar.open(`Collection "${collection.name}" deleted`, 'Close', {
        duration: 3000
      });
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