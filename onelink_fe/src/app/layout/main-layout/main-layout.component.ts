import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { LayoutService } from '../../core/services/layout.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, BreadcrumbsComponent],
  template: `
    <app-header [hideAuth]="hideAuth" (menuToggle)="onMenuToggle()"></app-header>
    <app-breadcrumbs></app-breadcrumbs>
    <div class="layout-content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .layout-content { padding: 16px; }
  `]
})
export class MainLayoutComponent {
  hideAuth = false;
  constructor(private layout: LayoutService, private route: ActivatedRoute) {
    this.route.data.subscribe(d => this.hideAuth = !!d['hideAuth']);
  }

  onMenuToggle(): void {
    this.layout.toggleMenu();
  }
}