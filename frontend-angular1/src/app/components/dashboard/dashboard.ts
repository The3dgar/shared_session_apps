import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/auth-service';

type UserRole = 'user' | 'admin';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly NEXTJS_HOME_URL = environment.nextjsBaseUrl;
  private readonly ADMIN_HOME_URL = environment.adminBaseUrl;

  userRole: UserRole = 'user';
  userName: string = '';

  private authService = inject(AuthService);

  ngOnInit(): void {
    this.authService.userData$.subscribe((data) => {
      if (data) {
        this.userRole = data.role as UserRole;
        this.userName = data.name.split('@')[0];
      }
    });
  }

  goBackToHome(): void {
    const mainHref = this.userRole === 'admin' ? this.ADMIN_HOME_URL : this.NEXTJS_HOME_URL;
    window.location.href = mainHref;
  }
}
