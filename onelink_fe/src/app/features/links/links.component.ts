import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

interface Link {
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
}

@Component({
  selector: 'app-links',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  template: `
    <div class="links-container">
      <div class="links-header">
        <h1>My Links</h1>
        <p>Manage and organize your saved links</p>
        
        <div class="header-actions">
          <button mat-raised-button color="primary" routerLink="/links/create">
            <mat-icon>add</mat-icon>
            Add New Link
          </button>
        </div>
      </div>

      <div class="filters-section">
        <mat-form-field appearance="outline">
          <mat-label>Search links</mat-label>
          <input matInput [(ngModel)]="searchTerm" (input)="filterLinks()" placeholder="Search by title, description, or tags">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Filter by collection</mat-label>
          <mat-select [(ngModel)]="selectedCollection" (selectionChange)="filterLinks()">
            <mat-option value="">All Collections</mat-option>
            <mat-option value="web-dev">Web Development</mat-option>
            <mat-option value="design">Design Inspiration</mat-option>
            <mat-option value="learning">Learning Resources</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="links-grid" *ngIf="filteredLinks.length > 0; else noLinks">
        <mat-card *ngFor="let link of filteredLinks" class="link-card">
          <mat-card-header>
            <img mat-card-avatar [src]="link.favicon" [alt]="link.title" class="favicon">
            <mat-card-title>{{ link.title }}</mat-card-title>
            <mat-card-subtitle>{{ link.url }}</mat-card-subtitle>
            <button mat-icon-button [matMenuTriggerFor]="linkMenu">
              <mat-icon>more_vert</mat-icon>
            </button>
            <mat-menu #linkMenu="matMenu">
              <button mat-menu-item [routerLink]="['/links', link.id, 'edit']">
                <mat-icon>edit</mat-icon>
                <span>Edit</span>
              </button>
              <button mat-menu-item (click)="copyLink(link.url)">
                <mat-icon>content_copy</mat-icon>
                <span>Copy URL</span>
              </button>
              <button mat-menu-item (click)="deleteLink(link.id)">
                <mat-icon>delete</mat-icon>
                <span>Delete</span>
              </button>
            </mat-menu>
          </mat-card-header>

          <mat-card-content>
            <p class="link-description">{{ link.description }}</p>
            
            <div class="link-tags" *ngIf="link.tags.length > 0">
              <mat-chip-set>
                <mat-chip *ngFor="let tag of link.tags">{{ tag }}</mat-chip>
              </mat-chip-set>
            </div>

            <div class="link-meta">
              <span class="collection-badge" *ngIf="link.collectionName">
                <mat-icon>folder</mat-icon>
                {{ link.collectionName }}
              </span>
              <span class="click-count">
                <mat-icon>visibility</mat-icon>
                {{ link.clickCount }} clicks
              </span>
            </div>
          </mat-card-content>

          <mat-card-actions>
            <button mat-button (click)="openLink(link.url)">
              <mat-icon>open_in_new</mat-icon>
              Open
            </button>
            <button mat-button [routerLink]="['/links', link.id]">
              <mat-icon>visibility</mat-icon>
              View Details
            </button>
            <button mat-button [routerLink]="['/links', link.id, 'edit']">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <ng-template #noLinks>
        <div class="empty-state">
          <mat-icon class="empty-icon">link_off</mat-icon>
          <h2>No Links Found</h2>
          <p *ngIf="searchTerm || selectedCollection; else noLinksAtAll">
            No links match your current filters. Try adjusting your search criteria.
          </p>
          <ng-template #noLinksAtAll>
            <p>Start building your link collection by adding your first link</p>
            <button mat-raised-button color="primary" routerLink="/links/create">
              <mat-icon>add</mat-icon>
              Add Your First Link
            </button>
          </ng-template>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .links-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .links-header {
      margin-bottom: 32px;
    }

    .links-header h1 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .links-header p {
      margin: 0 0 16px 0;
      color: #666;
    }

    .header-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .filters-section {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }

    .filters-section mat-form-field {
      min-width: 200px;
      flex: 1;
    }

    .links-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .link-card {
      height: fit-content;
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }

    .link-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .favicon {
      width: 24px;
      height: 24px;
      border-radius: 4px;
    }

    .link-description {
      color: #666;
      margin-bottom: 16px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .link-tags {
      margin-bottom: 16px;
    }

    .link-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
      color: #666;
      flex-wrap: wrap;
      gap: 8px;
    }

    .collection-badge,
    .click-count {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .collection-badge {
      background-color: #f5f5f5;
      padding: 4px 8px;
      border-radius: 12px;
    }

    .collection-badge mat-icon,
    .click-count mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .empty-state {
      text-align: center;
      padding: 64px 24px;
      color: #666;
    }

    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      color: #ccc;
    }

    .empty-state h2 {
      margin: 16px 0;
      color: #333;
    }

    .empty-state p {
      margin-bottom: 24px;
    }

    .empty-state button {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .links-grid {
        grid-template-columns: 1fr;
      }
      
      .filters-section {
        flex-direction: column;
      }
      
      .filters-section mat-form-field {
        min-width: unset;
      }
    }
  `]
})
export class LinksComponent implements OnInit {
  links: Link[] = [];
  filteredLinks: Link[] = [];
  searchTerm = '';
  selectedCollection = '';

  ngOnInit(): void {
    this.loadLinks();
  }

  loadLinks(): void {
    // TODO: Implement actual API call to load links
    // For now, using mock data
    this.links = [
      {
        id: '1',
        title: 'Angular Documentation',
        url: 'https://angular.io/docs',
        description: 'Official Angular documentation with guides, API reference, and tutorials.',
        favicon: 'https://angular.io/assets/images/favicons/favicon.ico',
        tags: ['angular', 'documentation', 'frontend'],
        collectionId: 'web-dev',
        collectionName: 'Web Development',
        isPublic: true,
        clickCount: 45,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-20')
      },
      {
        id: '2',
        title: 'Material Design Guidelines',
        url: 'https://material.io/design',
        description: 'Google\'s Material Design system guidelines and components.',
        favicon: 'https://material.io/favicon.ico',
        tags: ['design', 'material', 'ui'],
        collectionId: 'design',
        collectionName: 'Design Inspiration',
        isPublic: true,
        clickCount: 23,
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-18')
      },
      {
        id: '3',
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org/docs/',
        description: 'Complete guide to TypeScript language features and best practices.',
        favicon: 'https://www.typescriptlang.org/favicon-32x32.png',
        tags: ['typescript', 'programming', 'javascript'],
        collectionId: 'learning',
        collectionName: 'Learning Resources',
        isPublic: false,
        clickCount: 67,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-22')
      }
    ];
    
    this.filteredLinks = [...this.links];
  }

  filterLinks(): void {
    this.filteredLinks = this.links.filter(link => {
      const matchesSearch = !this.searchTerm || 
        link.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        link.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        link.tags.some(tag => tag.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const matchesCollection = !this.selectedCollection || 
        link.collectionId === this.selectedCollection;
      
      return matchesSearch && matchesCollection;
    });
  }

  openLink(url: string): void {
    window.open(url, '_blank');
  }

  copyLink(url: string): void {
    navigator.clipboard.writeText(url).then(() => {
      // TODO: Show success message
      console.log('Link copied to clipboard');
    });
  }

  deleteLink(linkId: string): void {
    // TODO: Implement delete confirmation dialog and API call
    console.log('Delete link:', linkId);
  }
}