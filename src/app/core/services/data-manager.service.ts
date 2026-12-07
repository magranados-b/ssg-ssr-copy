
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class DataManagerService {

  private readonly platformId = inject(PLATFORM_ID);

  public setSessionStorageTheme(checked: boolean): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    sessionStorage.setItem('theme', checked ? 'dark' : 'light');
  }

  public getSessionStorageTheme(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const theme: string | null = sessionStorage.getItem('theme');

    return theme;
  }

  public deleteSessionStorageTheme(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    sessionStorage.removeItem('theme');
  }
}
