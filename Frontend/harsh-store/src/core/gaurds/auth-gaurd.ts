
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const authService = inject(AuthService);

  const token = localStorage.getItem('token');

  if (!token) {
    router.navigate(['/login'], {
      queryParams: { returnUrl: state.url }
    });

    return false;
  }

  // Check whether this route requires STORE role
  const requiredRole = route.data['role'];

  if (requiredRole) {

    const userRole = authService.getUserRole();

    if (userRole !== requiredRole) {
      router.navigate(['/']);
      return false;
    }
  }

  return true;
};
