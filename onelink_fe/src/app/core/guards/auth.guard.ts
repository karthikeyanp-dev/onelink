import { inject } from '@angular/core';
import { Router, CanActivateFn, CanActivateChildFn, CanMatchFn } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Force check token validity before allowing access
  const token = authService.getAccessToken();
  if (!token) {
    // Clear any cached authentication state
    authService.clearSession();
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  // Immediately validate token and refresh auth state
  authService.refreshAuthState();

  return authService.isAuthenticated$.pipe(
    take(1),
    map(isAuthenticated => {
      if (isAuthenticated) {
        return true;
      } else {
        // Redirect to login page with return url
        inject(Router).navigate(['/login'], { queryParams: { returnUrl: state.url } });
        return false;
      }
    })
  );
};

// Also expose a CanActivateChild variant for child routes
export const authGuardChild: CanActivateChildFn = (route, state) => authGuard(route, state);

// Guest guard - redirects authenticated users away from auth pages
export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check token presence and validate it
  const token = authService.getAccessToken();
  if (token) {
    // Immediately validate token and refresh auth state
    authService.refreshAuthState();
    // Clear session if token exists but is invalid
    if (!authService.hasValidToken()) {
      authService.clearSession();
    }
    router.navigate(['/dashboard']);
    return false;
  }

  return authService.isAuthenticated$.pipe(
    take(1),
    map(isAuthenticated => {
      if (!isAuthenticated) {
        return true;
      } else {
        // Redirect to dashboard if already authenticated
        inject(Router).navigate(['/dashboard']);
        return false;
      }
    })
  );
};

// Also expose a CanActivateChild variant for guest-only child routes
export const guestGuardChild: CanActivateChildFn = (route, state) => guestGuard(route, state);

// CanMatch variants (Angular 15+) to prevent even matching/loading routes unless allowed
export const authMatchGuard: CanMatchFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.hasValidToken()) {
    // Keep state synced
    authService.refreshAuthState();
    return true;
  }
  authService.clearSession();
  return router.createUrlTree(['/login']);
};

export const guestMatchGuard: CanMatchFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.hasValidToken()) {
    // Already authenticated users should be redirected away from guest pages
    authService.refreshAuthState();
    return router.createUrlTree(['/dashboard']);
  }
  return true;
};