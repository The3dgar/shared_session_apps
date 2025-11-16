import { Routes } from '@angular/router';
import { AdminLoginComponent } from './components/admin-login/admin-login';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';

import { alreadyLoggedGuard } from './core/already-logged-guard';
import { noAuthGuard } from './core/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: AdminLoginComponent,
    canActivate: [alreadyLoggedGuard], 
  },
  {
    path: 'dashboard',
    component: AdminDashboardComponent,
    canActivate: [noAuthGuard], 
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
];
