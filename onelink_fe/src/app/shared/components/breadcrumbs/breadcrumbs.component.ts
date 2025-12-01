import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router, RouterModule, UrlSegment } from '@angular/router';
import { filter, map, startWith, Subject, switchMap, takeUntil } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HttpClient } from '@angular/common/http';
import { Observable, of, combineLatest } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

interface Breadcrumb {
  label: string;
  url: string;
}

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule, MatTooltipModule],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a class="home-link" [routerLink]="['/']" mat-button>
        <mat-icon>home</mat-icon>
        <span>Home</span>
      </a>
      <ng-container *ngFor="let bc of breadcrumbs; let last = last">
        <span class="separator">/</span>
        <a *ngIf="!last" [routerLink]="bc.url" mat-button class="crumb-link" [matTooltip]="bc.label" [attr.title]="bc.label" [attr.aria-label]="bc.label">
          <span class="crumb-text">{{ bc.label }}</span>
        </a>
        <span *ngIf="last" class="crumb-current" [matTooltip]="bc.label" [attr.title]="bc.label" [attr.aria-label]="bc.label">
          <span class="crumb-text">{{ bc.label }}</span>
        </span>
      </ng-container>
      <ng-container *ngIf="isLoading">
        <span class="separator">/</span>
        <span class="crumb-skeleton" aria-hidden="true"></span>
      </ng-container>
    </nav>
  `,
  styles: [`
    .breadcrumbs {
      height: 48px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      padding: 0 16px;
      color: #555;
      border-bottom: 1px solid #eee;
      background: #fff;
    }
    .home-link { display: inline-flex; align-items: center; gap: 4px; }
    .separator { color: #999; }
    .crumb-link { color: #1976d2; text-decoration: none; display: inline-flex; align-items: center; max-width: 220px; }
    .crumb-current { font-weight: 600; color: #333; display: inline-flex; align-items: center; max-width: 240px; }
    .crumb-text { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; display: inline-block; max-width: 100%; }
    .crumb-skeleton {
      display: inline-block;
      width: 140px;
      height: 14px;
      border-radius: 7px;
      background: linear-gradient(90deg, #eee 25%, #f5f5f5 37%, #eee 63%);
      background-size: 400% 100%;
      animation: shimmer 1.2s ease-in-out infinite;
    }
    @keyframes shimmer {
      0% { background-position: 100% 0; }
      100% { background-position: 0 0; }
    }
  `]
})
export class BreadcrumbsComponent implements OnDestroy {
  breadcrumbs: Breadcrumb[] = [];
  isLoading = false;
  private destroy$ = new Subject<void>();

  constructor(private router: Router, private route: ActivatedRoute, private http: HttpClient) {
    this.router.events.pipe(
      filter(ev => ev instanceof NavigationEnd),
      startWith(null),
      takeUntil(this.destroy$),
      switchMap(() => {
        this.isLoading = true;
        return this.buildBreadcrumbs$();
      })
    ).subscribe({
      next: (bcs) => {
        this.breadcrumbs = bcs;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  private buildBreadcrumbs$(): Observable<Breadcrumb[]> {
    const breadcrumbs$: Observable<Breadcrumb>[] = [];
    let currentRoute = this.route.root;
    let url = '';
    let lastStaticSegment = '';

    while (currentRoute) {
      const child = currentRoute.firstChild;
      if (!child) break;

      const routeConfig = child.routeConfig;
      const path = routeConfig?.path ?? '';

      if (path && path !== '**') {
        const segments: UrlSegment[] = child.snapshot.url;
        const segmentPath = segments.map(s => s.path).join('/');
        if (segmentPath) {
          url += `/${segmentPath}`;
        }

        const staticLabel: string | undefined = (routeConfig?.data as any)?.breadcrumb;
        const isParamSegment = /(^|\/):/.test(path);

        if (!isParamSegment) {
          lastStaticSegment = segmentPath || path;
        }

        let label$: Observable<string>;
        if (isParamSegment) {
          const id = child.snapshot.params['id'] || child.snapshot.params['collectionId'] || child.snapshot.params['linkId'];
          // derive static prefix (e.g., 'links' from 'links/:id') if lastStaticSegment is empty
          const staticPrefix = (path.split('/:')[0] || '').trim();
          const context = lastStaticSegment || staticPrefix;
          if (context.includes('collections') || context === 'collections') {
            label$ = this.fetchCollectionName(id).pipe(catchError(() => of(staticLabel || 'Collection')));
          } else if (context.includes('links') || context === 'links') {
            label$ = this.fetchLinkTitle(id).pipe(catchError(() => of(staticLabel || 'Link')));
          } else if (context.includes('public') || context === 'public') {
            label$ = this.fetchPublicCollectionName(id).pipe(catchError(() => of(staticLabel || 'Public Collection')));
          } else {
            label$ = of(staticLabel || this.fallbackLabel(segmentPath || path));
          }
        } else if (staticLabel && (staticLabel === 'Detail' || staticLabel === 'Link')) {
          const id = child.snapshot.params['id'] || child.snapshot.params['collectionId'] || child.snapshot.params['linkId'];
          const staticPrefix = (path.split('/:')[0] || '').trim();
          const context = lastStaticSegment || staticPrefix;
          if (id && (context.includes('collections') || context === 'collections') && staticLabel !== 'Link') {
            label$ = this.fetchCollectionName(id).pipe(catchError(() => of(staticLabel)));
          } else if ((id && (context.includes('links') || context === 'links')) || staticLabel === 'Link') {
            label$ = this.fetchLinkTitle(id).pipe(catchError(() => of(staticLabel)));
          } else {
            label$ = of(staticLabel);
          }
        } else {
          label$ = of(staticLabel || this.fallbackLabel(segmentPath || path));
        }

        breadcrumbs$.push(label$.pipe(map(label => ({ label, url }))));
      }

      currentRoute = child;
    }

    if (breadcrumbs$.length === 0) return of([]);
    return combineLatest(breadcrumbs$);
  }

  private fetchCollectionName(id: string): Observable<string> {
    return this.http.get<{ name: string }>(`${environment.apiUrl}/v1/collections/${id}`).pipe(
      map(res => res?.name || 'Collection')
    );
  }

  private fetchPublicCollectionName(id: string): Observable<string> {
    return this.http.get<{ name: string }>(`${environment.apiUrl}/v1/public/collections/${id}`).pipe(
      map(res => res?.name || 'Collection')
    );
  }

  private fetchLinkTitle(id: string): Observable<string> {
    return this.http.get<{ title: string }>(`${environment.apiUrl}/v1/links/${id}`).pipe(
      map(res => res?.title || 'Link')
    );
  }

  private fallbackLabel(path: string): string {
    const clean = path.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    return clean || 'Detail';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}