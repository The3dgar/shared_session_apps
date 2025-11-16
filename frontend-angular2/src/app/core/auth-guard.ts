import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AdminAuthService } from './admin-auth-service';
import { map } from 'rxjs';

export const noAuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AdminAuthService);
  const router = inject(Router);

  return authService.checkSession().pipe(
    map((response) => {
      if (response.isAuthenticated && response.role === 'admin') {
        return true;
      } else {
        return router.createUrlTree(['/login']);
      }
    })
  );
};
