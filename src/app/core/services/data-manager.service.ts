import { Service } from '@angular/core';

@Service()
export class DataManagerService {
  public setSessionStorageTheme(checked: boolean): void {
    sessionStorage.setItem('theme', checked ? 'dark' : 'light');
  }

  public getSessionStorageTheme(): string | null {
    const theme: string | null = sessionStorage.getItem('theme');
    return theme;
  }

  public deleteSessionStorageTheme(): void {
    sessionStorage.removeItem('theme');
  }
}
