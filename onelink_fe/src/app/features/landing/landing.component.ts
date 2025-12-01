import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  template: `
    <div class="landing-container">
      
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <h1>Organize Your Digital Life</h1>
          <p class="hero-subtitle">
            Save, organize, and share your favorite links with OneLink. 
            The ultimate bookmark manager for the modern web.
          </p>
          <div class="hero-actions">
            <button mat-raised-button color="primary" size="large" routerLink="/register">
              <mat-icon>rocket_launch</mat-icon>
              Start Free Today
            </button>
            <button mat-stroked-button size="large" routerLink="/login">
              <mat-icon>login</mat-icon>
              Sign In
            </button>
          </div>
        </div>
        <div class="hero-image">
          <mat-icon class="hero-icon">bookmark_border</mat-icon>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="section-header">
          <h2>Why Choose OneLink?</h2>
          <p>Powerful features to help you manage your digital bookmarks</p>
        </div>
        
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>collections_bookmark</mat-icon>
              <mat-card-title>Smart Collections</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Organize your links into smart collections with tags, categories, and custom sorting.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>share</mat-icon>
              <mat-card-title>Easy Sharing</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Share your collections with friends, colleagues, or make them public for everyone.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>search</mat-icon>
              <mat-card-title>Powerful Search</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Find any link instantly with our advanced search and filtering capabilities.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>sync</mat-icon>
              <mat-card-title>Cross-Platform Sync</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Access your bookmarks from any device with real-time synchronization.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>security</mat-icon>
              <mat-card-title>Privacy First</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Your data is encrypted and secure. Choose what to share and what to keep private.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>analytics</mat-icon>
              <mat-card-title>Link Analytics</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Track link performance and get insights about your most valuable bookmarks.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of users who have already organized their digital life with OneLink.</p>
          <button mat-raised-button color="primary" size="large" routerLink="/register">
            <mat-icon>person_add</mat-icon>
            Create Free Account
          </button>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <div class="footer-content">
          <div class="footer-section">
            <div class="logo">
              <mat-icon>link</mat-icon>
              <span>OneLink</span>
            </div>
            <p>The ultimate bookmark manager for the modern web.</p>
          </div>
          
          <div class="footer-section">
            <h3>Product</h3>
            <ul>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2024 OneLink. All rights reserved.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .landing-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .landing-header {
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 24px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.5rem;
      font-weight: 600;
      color: #1976d2;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .hero-section {
      padding: 80px 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      min-height: 600px;
    }

    .hero-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      width: 100%;
    }

    .hero-content h1 {
      font-size: 3.5rem;
      font-weight: 700;
      margin: 0 0 24px 0;
      line-height: 1.2;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      margin: 0 0 32px 0;
      opacity: 0.9;
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .hero-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      font-size: 1.1rem;
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hero-icon {
      font-size: 300px;
      width: 300px;
      height: 300px;
      opacity: 0.3;
    }

    .features-section {
      padding: 80px 24px;
      background: #f8f9fa;
    }

    .section-header {
      text-align: center;
      max-width: 600px;
      margin: 0 auto 60px auto;
    }

    .section-header h2 {
      font-size: 2.5rem;
      font-weight: 600;
      margin: 0 0 16px 0;
      color: #333;
    }

    .section-header p {
      font-size: 1.1rem;
      color: #666;
      margin: 0;
    }

    .features-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 24px;
    }

    .feature-card {
      height: 100%;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .feature-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    }

    .feature-card mat-icon[mat-card-avatar] {
      background: #1976d2;
      color: white;
    }

    .cta-section {
      padding: 80px 24px;
      background: #1976d2;
      color: white;
      text-align: center;
    }

    .cta-content {
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-content h2 {
      font-size: 2.5rem;
      font-weight: 600;
      margin: 0 0 16px 0;
    }

    .cta-content p {
      font-size: 1.1rem;
      margin: 0 0 32px 0;
      opacity: 0.9;
    }

    .cta-content button {
      background: white;
      color: #1976d2;
      padding: 12px 24px;
      font-size: 1.1rem;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .landing-footer {
      background: #333;
      color: white;
      padding: 60px 24px 24px 24px;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 40px;
    }

    .footer-section h3 {
      margin: 0 0 16px 0;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section li {
      margin-bottom: 8px;
    }

    .footer-section a {
      color: #ccc;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .footer-section a:hover {
      color: white;
    }

    .footer-bottom {
      max-width: 1200px;
      margin: 40px auto 0 auto;
      padding-top: 24px;
      border-top: 1px solid #555;
      text-align: center;
      color: #ccc;
    }

    @media (max-width: 768px) {
      .header-content {
        padding: 0 16px;
      }
      
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 40px;
      }
      
      .hero-content h1 {
        font-size: 2.5rem;
      }
      
      .hero-icon {
        font-size: 200px;
        width: 200px;
        height: 200px;
      }
      
      .features-grid {
        grid-template-columns: 1fr;
      }
      
      .footer-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      
      .section-header h2 {
        font-size: 2rem;
      }
      
      .cta-content h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class LandingComponent {
  constructor() {}
}