import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminAuthService } from '../../core/admin-auth-service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})

export class AdminLoginComponent {
  email = 'admin@test.com';
  password = 'admin123';
  errorMessage: string | null = null;

  private adminAuthService = inject(AdminAuthService);
  private router = inject(Router);

  onLogin() {
    this.errorMessage = null;
    this.adminAuthService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = 'Credenciales no válidas o error de API.';
      },
    });
  }
}
