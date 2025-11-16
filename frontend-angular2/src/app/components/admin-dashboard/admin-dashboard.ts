import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { environment } from '../../../environments/environment.development';
import { AdminAuthService } from '../../core/admin-auth-service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboardComponent implements OnInit {
  adminName: string = 'Admin';
  private router = inject(Router);

  applications = [
    { id: 1, name: 'Application One' },
    { id: 2, name: 'Application Two' },
  ];

  private authService = inject(AdminAuthService);

  private readonly ANGULAR1_BASE_URL = environment.angular1BaseUrl;

  ngOnInit(): void {
    this.authService.checkSession().subscribe((response) => {
      if (response.isAuthenticated) {
        this.adminName = response.name;
      }
    });
  }

  goToUserApp(appId: number): void {
    if (appId !== this.applications[0].id) {
      return alert('This app is not connected');
    }

    const redirectionUrl = `${this.ANGULAR1_BASE_URL}/dashboard`;

    window.location.href = redirectionUrl;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        this.router.navigate(['/login']);
      },
    });
  }
}
