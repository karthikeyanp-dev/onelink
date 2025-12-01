import { Routes } from '@angular/router';

export const routes: Routes = [
  // Public landing and public resources wrapped in MainLayout without auth actions
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    data: { breadcrumb: 'Home', hideAuth: true },
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent),
        data: { breadcrumb: 'Home' }
      },
      {
        path: 'public/:collectionId',
        loadComponent: () => import('./features/collections/public-collection/public-collection.component').then(m => m.PublicCollectionComponent),
        data: { breadcrumb: 'Public Collection' }
      }
    ]
  },

  // Auth (guest-only) routes (no header on these pages)
  {
    path: '',
    canMatch: [() => import('./core/guards/auth.guard').then(m => m.guestMatchGuard)],
    canActivateChild: [() => import('./core/guards/auth.guard').then(m => m.guestGuard)],
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
      { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent) },
      { path: 'verify-email', loadComponent: () => import('./features/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent) }
    ]
  },

  // Protected routes wrapped in MainLayout
  {
    path: '',
    canMatch: [() => import('./core/guards/auth.guard').then(m => m.authMatchGuard)],
    canActivate: [() => import('./core/guards/auth.guard').then(m => m.authGuard)],
    canActivateChild: [() => import('./core/guards/auth.guard').then(m => m.authGuard)],
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    data: { breadcrumb: 'Home' },
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent), data: { breadcrumb: 'Dashboard' } },
      {
        path: 'collections',
        data: { breadcrumb: 'Collections' },
        children: [
          { path: '', pathMatch: 'full', loadComponent: () => import('./features/collections/collections-list/collections-list.component').then(m => m.CollectionsListComponent), data: { breadcrumb: 'All' } },
          { path: ':id', loadComponent: () => import('./features/collections/collection-detail/collection-detail.component').then(m => m.CollectionDetailComponent), data: { breadcrumb: 'Detail' } },
          { path: ':collectionId/links/:linkId', loadComponent: () => import('./features/links/link-detail/link-detail.component').then(m => m.LinkDetailComponent), data: { breadcrumb: 'Link' } }
        ]
      },
      { path: 'links', pathMatch: 'full', loadComponent: () => import('./features/links/links.component').then(m => m.LinksComponent), data: { breadcrumb: 'Links' } },
      { path: 'links/:id', loadComponent: () => import('./features/links/link-detail/link-detail.component').then(m => m.LinkDetailComponent), data: { breadcrumb: 'Detail' } },
      { path: 'profile', loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent), data: { breadcrumb: 'Profile' } },
      { path: 'settings', loadComponent: () => import('./features/settings/settings.component').then(m => m.SettingsComponent), data: { breadcrumb: 'Settings' } }
    ]
  },

  // Wildcard route - show header/breadcrumbs too (layout), but page content is NotFound
  {
    path: '**',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    data: { breadcrumb: 'Not Found', hideAuth: true },
    children: [
      { path: '', loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent), data: { breadcrumb: 'Not Found' } }
    ]
  }
];
