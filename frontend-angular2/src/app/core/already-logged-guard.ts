import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AdminAuthService } from './admin-auth-service';
import { map } from 'rxjs';

export const alreadyLoggedGuard: CanActivateFn = (route, state) => {
  const authService = inject(AdminAuthService);
  const router = inject(Router);

  return authService.checkSession().pipe(
    map((response) => {
      if (response.isAuthenticated && response.role === 'admin') {
        return router.createUrlTree(['/dashboard']);
      } else {
        return true;
      }
    })
  );
};
