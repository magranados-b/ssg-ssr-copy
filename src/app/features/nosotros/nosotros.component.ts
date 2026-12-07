import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  imports: [MatCardModule],
  selector: 'app-nosotros',
  styleUrl: './nosotros.component.scss',
  templateUrl: './nosotros.component.html',
})
export class NosotrosComponent {
  private readonly platformId = inject(PLATFORM_ID);

  public environment: string = '';
  public currentDate: Date = new Date();
  public isoDate: string = '';
  public localDate: string = '';
  public timeZone: string = '';
  public screenWidth: number = 0;
  public randomNumber: number = Math.random();
  public storageTheme: string | null = null;
  public componentExecution: number = 0;

  public ngOnInit(): void {
    this.environment = isPlatformBrowser(this.platformId) ? 'Browser' : 'Server';

    this.isoDate = this.currentDate.toISOString();

    this.localDate = this.currentDate.toLocaleString('es-MX');

    this.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (isPlatformBrowser(this.platformId)) {
      this.screenWidth = window.innerWidth;

      this.storageTheme = sessionStorage.getItem('theme');
    }

    this.componentExecution++;

    console.log('Entorno:', this.environment);
    console.log('Fecha:', this.currentDate);
    console.log('Zona horaria:', this.timeZone);
    console.log('Ancho pantalla:', this.screenWidth);
    console.log('Número aleatorio:', this.randomNumber);
  }

  public getRandomNumber(): void {
    this.randomNumber = Math.random();
  }

  public getCurrentBrowserDate(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.currentDate = new Date();
    this.isoDate = this.currentDate.toISOString();
    this.localDate = this.currentDate.toLocaleString('es-MX');
  }

  public getScreenWidth(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.screenWidth = window.innerWidth;
  }

  public getStorageTheme(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.storageTheme = sessionStorage.getItem('theme');
  }
}
