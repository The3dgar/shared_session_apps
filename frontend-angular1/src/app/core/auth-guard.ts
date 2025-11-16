import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { map } from 'rxjs';
import { AuthService } from './auth-service';
import { environment } from '../../environments/environment';

export const authGuard: CanActivateFn = (_route, _state) => {
  const authService = inject(AuthService);

  const NEXTJS_HOME_URL = environment.nextjsBaseUrl;

  return authService.checkSession().pipe(
    map((response) => {
      if (response.isAuthenticated) {
        return true;
      } else {
        window.location.href = NEXTJS_HOME_URL;
        return false;
      }
    })
  );
};
