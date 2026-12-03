import { Component, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { DataService } from '../../../../core/services/data.service';
import { DataManagerService } from '../../../../core/services/data-manager.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [
    MatToolbarModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSlideToggleModule,
    RouterLink,
    RouterLinkActive,
  ],
  selector: 'app-toolbar',
  styleUrl: './toolbar.component.scss',
  templateUrl: './toolbar.component.html',
})
export class ToolbarComponent implements OnInit {
  public checked: WritableSignal<boolean> = signal<boolean>(false);
  private readonly dataManagerService: DataManagerService =
    inject<DataManagerService>(DataManagerService);
  private readonly dataService: DataService = inject<DataService>(DataService);
  private platformId: Object = inject<Object>(PLATFORM_ID);

  ngOnInit(): void {
    const theme: string = this.getTheme();
    theme === 'dark' ? this.checked.set(true) : this.checked.set(false);
  }

  public onToggleChange(event: MatSlideToggleChange): void {
    this.checked.set(event.checked);
    this.dataManagerService.setSessionStorageTheme(event.checked);
    this.changeTheme(event.checked ? 'dark' : 'light');
  }

  public onMenuClick(): void {
    this.dataService.sidenavToggle = !this.dataService.sidenavToggle();
  }

  private getTheme(): string {
    const theme: string | null = this.dataManagerService.getSessionStorageTheme();
    return theme ? theme : 'light';
  }

  private changeTheme(theme: string): void {
    if (isPlatformBrowser(this.platformId)) {
      if (theme === 'dark') {
        this.checked.set(true);
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      } else {
        this.checked.set(false);
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
    }
  }
}
