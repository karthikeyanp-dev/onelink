import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CacheControlService } from './core/services/cache-control.service';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('onelink');

  constructor(
    private cacheControlService: CacheControlService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Disable caching globally to prevent browser back button issues
    this.cacheControlService.disableCaching();
    
    // Check token presence on app initialization
    this.checkTokenAndInitialize();
    window.addEventListener('popstate', this.handlePopState);
  }

  ngOnDestroy(): void {
    window.removeEventListener('popstate', this.handlePopState);
  }

  private handlePopState = () => {
    if (!this.authService.hasValidToken()) {
      this.authService.clearSession();
      this.router.navigate(['/login']);
    }
  };

  private checkTokenAndInitialize(): void {
    const token = this.authService.getAccessToken();
    
    if (!token) {
      // No token found - clear session and navigate to login
      this.authService.clearSession();
      this.router.navigate(['/login']);
    } else {
      // Token found - validate it and refresh auth state
      this.authService.refreshAuthState();
    }
  }
}
