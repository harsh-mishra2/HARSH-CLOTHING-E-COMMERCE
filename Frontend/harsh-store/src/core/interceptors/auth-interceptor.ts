
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('token');

  const isAuthRequest =
    req.url.includes('/login') ||
    req.url.includes('/signup');

  if (
    token &&
    req.url.startsWith('http://localhost:8080') &&
    !isAuthRequest
  ) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
