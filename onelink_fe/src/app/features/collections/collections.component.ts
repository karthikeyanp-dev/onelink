import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';

interface Collection {
  id: string;
  name: string;
  description: string;
  linkCount: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule
  ],
  template: `
    <div class="collections-container">
      <div class="collections-header">
        <h1>My Collections</h1>
        <p>Organize your links into collections</p>
        <button mat-raised-button color="primary" routerLink="/collections/create">
          <mat-icon>add</mat-icon>
          Create New Collection
        </button>
      </div>

      <div class="collections-grid" *ngIf="collections.length > 0; else noCollections">
        <mat-card *ngFor="let collection of collections" class="collection-card">
          <mat-card-header>
            <mat-card-title>{{ collection.name }}</mat-card-title>
            <mat-card-subtitle>{{ collection.linkCount }} links</mat-card-subtitle>
            <button mat-icon-button [matMenuTriggerFor]="collectionMenu">
              <mat-icon>more_vert</mat-icon>
            </button>
            <mat-menu #collectionMenu="matMenu">
              <button mat-menu-item [routerLink]="['/collections', collection.id, 'edit']">
                <mat-icon>edit</mat-icon>
                <span>Edit</span>
              </button>
              <button mat-menu-item (click)="deleteCollection(collection.id)">
                <mat-icon>delete</mat-icon>
                <span>Delete</span>
              </button>
              <button mat-menu-item (click)="shareCollection(collection.id)">
                <mat-icon>share</mat-icon>
                <span>Share</span>
              </button>
            </mat-menu>
          </mat-card-header>

          <mat-card-content>
            <p class="collection-description">{{ collection.description }}</p>
            
            <div class="collection-tags" *ngIf="collection.tags.length > 0">
              <mat-chip-set>
                <mat-chip *ngFor="let tag of collection.tags">{{ tag }}</mat-chip>
              </mat-chip-set>
            </div>

            <div class="collection-meta">
              <span class="visibility-badge" [class.public]="collection.isPublic">
                <mat-icon>{{ collection.isPublic ? 'public' : 'lock' }}</mat-icon>
                {{ collection.isPublic ? 'Public' : 'Private' }}
              </span>
              <span class="created-date">Created {{ collection.createdAt | date:'shortDate' }}</span>
            </div>
          </mat-card-content>

          <mat-card-actions>
            <button mat-button [routerLink]="['/collections', collection.id]">
              <mat-icon>visibility</mat-icon>
              View
            </button>
            <button mat-button [routerLink]="['/collections', collection.id, 'edit']">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <ng-template #noCollections>
        <div class="empty-state">
          <mat-icon class="empty-icon">folder_open</mat-icon>
          <h2>No Collections Yet</h2>
          <p>Create your first collection to organize your links</p>
          <button mat-raised-button color="primary" routerLink="/collections/create">
            <mat-icon>add</mat-icon>
            Create Your First Collection
          </button>
        </div>
      </ng-template>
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
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .collections-header h1 {
      margin: 0;
      color: #333;
    }

    .collections-header p {
      margin: 0;
      color: #666;
    }

    .collections-header button {
      align-self: flex-start;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .collections-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }

    .collection-card {
      height: fit-content;
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }

    .collection-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .collection-description {
      color: #666;
      margin-bottom: 16px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .collection-tags {
      margin-bottom: 16px;
    }

    .collection-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
      color: #666;
    }

    .visibility-badge {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 12px;
      background-color: #f5f5f5;
    }

    .visibility-badge.public {
      background-color: #e8f5e8;
      color: #2e7d32;
    }

    .visibility-badge mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .created-date {
      font-size: 0.75rem;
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
      .collections-grid {
        grid-template-columns: 1fr;
      }
      
      .collections-header {
        text-align: center;
      }
      
      .collections-header button {
        align-self: center;
      }
    }
  `]
})
export class CollectionsComponent implements OnInit {
  collections: Collection[] = [];

  ngOnInit(): void {
    this.loadCollections();
  }

  loadCollections(): void {
    // TODO: Implement actual API call to load collections
    // For now, using mock data
    this.collections = [
      {
        id: '1',
        name: 'Web Development',
        description: 'Useful resources for web development including frameworks, tools, and tutorials.',
        linkCount: 15,
        isPublic: true,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-20'),
        tags: ['development', 'web', 'programming']
      },
      {
        id: '2',
        name: 'Design Inspiration',
        description: 'Beautiful designs and creative inspiration from around the web.',
        linkCount: 8,
        isPublic: false,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-18'),
        tags: ['design', 'inspiration', 'ui']
      },
      {
        id: '3',
        name: 'Learning Resources',
        description: 'Educational content and online courses for continuous learning.',
        linkCount: 23,
        isPublic: true,
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-22'),
        tags: ['education', 'learning', 'courses']
      }
    ];
  }

  deleteCollection(collectionId: string): void {
    // TODO: Implement delete confirmation dialog and API call
    console.log('Delete collection:', collectionId);
  }

  shareCollection(collectionId: string): void {
    // TODO: Implement share functionality
    console.log('Share collection:', collectionId);
  }
}