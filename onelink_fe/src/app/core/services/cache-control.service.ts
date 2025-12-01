import { Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class CacheControlService {
  
  constructor(private meta: Meta) {}

  disableCaching(): void {
    // Add meta tags to prevent caching
    this.meta.addTag({ name: 'cache-control', content: 'no-cache, no-store, must-revalidate' });
    this.meta.addTag({ name: 'pragma', content: 'no-cache' });
    this.meta.addTag({ name: 'expires', content: '0' });
  }

  enableCaching(): void {
    // Remove cache control meta tags
    this.meta.removeTag('name="cache-control"');
    this.meta.removeTag('name="pragma"');
    this.meta.removeTag('name="expires"');
  }
}