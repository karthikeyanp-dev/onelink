import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  profilePicture?: string;
  bio?: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  username: string;
  displayName?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  token: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'onelink_access_token';
  private readonly REFRESH_TOKEN_KEY = 'onelink_refresh_token';
  private readonly USER_KEY = 'onelink_user';
  
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasValidToken());
  
  public currentUser$ = this.currentUserSubject.asObservable();
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {
    // Token validity is already checked in the BehaviorSubject initialization
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/v1/auth/login`, credentials)
      .pipe(
        tap(response => this.setSession(response)),
        catchError(error => {
          console.error('Login error:', error);
          throw error;
        })
      );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/v1/auth/register`, userData)
      .pipe(
        tap(response => this.setSession(response)),
        catchError(error => {
          console.error('Registration error:', error);
          throw error;
        })
      );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/v1/auth/logout`, {})
      .pipe(
        tap(() => this.clearSession()),
        catchError(error => {
          // Clear session even if logout fails
          this.clearSession();
          throw error;
        })
      );
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
    
    if (!refreshToken) {
      this.clearSession();
      throw new Error('No refresh token available');
    }

    return this.http.post<AuthResponse>(`${environment.apiUrl}/v1/auth/refresh`, { refreshToken })
      .pipe(
        tap(response => this.setSession(response)),
        catchError(error => {
          this.clearSession();
          throw error;
        })
      );
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/v1/auth/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/v1/auth/reset-password`, {
      token,
      newPassword
    });
  }

  verifyEmail(token: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/v1/auth/verify-email`, { token });
  }

  sendPasswordResetEmail(email: string): Observable<{ message: string }> {
    return this.forgotPassword(email);
  }

  resendVerificationEmail(): Observable<{ message: string }> {
    // This would need to be implemented based on your backend API
    // For now, returning a placeholder
    return this.http.post<{ message: string }>(`${environment.apiUrl}/v1/auth/resend-verification`, {});
  }

  getProfile(): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/v1/auth/profile`);
  }

  getCurrentUserFromAPI(): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/v1/auth/me`);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Force refresh of authentication state
  refreshAuthState(): void {
    const isValid = this.hasValidToken();
    const user = this.getUserFromStorage();
    
    this.currentUserSubject.next(isValid ? user : null);
    this.isAuthenticatedSubject.next(isValid);
    
    if (!isValid) {
      this.clearSession();
    }
  }

  private setSession(authResponse: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, authResponse.accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, authResponse.refreshToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(authResponse.user));
    
    this.currentUserSubject.next(authResponse.user);
    this.isAuthenticatedSubject.next(true);
  }

  clearSession(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  private getUserFromStorage(): User | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  hasValidToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) return false;
    
    try {
      // Proper token validation with expiration check
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Check if token has expiration and if it's still valid
      if (payload.exp && typeof payload.exp === 'number') {
        return payload.exp * 1000 > Date.now();
      }
      // If no expiration, assume token is valid (for development)
      return true;
    } catch {
      return false;
    }
  }


}