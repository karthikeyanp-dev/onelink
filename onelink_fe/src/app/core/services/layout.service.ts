import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private collapsedSubject = new BehaviorSubject<boolean>(false);
  private menuToggleSubject = new Subject<void>();

  // Observe collapsed state
  collapsed$ = this.collapsedSubject.asObservable();
  // Observe header menu button clicks
  menuToggle$ = this.menuToggleSubject.asObservable();

  toggleCollapsed(): void {
    this.collapsedSubject.next(!this.collapsedSubject.value);
  }

  setCollapsed(value: boolean): void {
    this.collapsedSubject.next(value);
  }

  toggleMenu(): void {
    this.menuToggleSubject.next();
  }
}