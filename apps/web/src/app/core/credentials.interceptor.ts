import { HttpInterceptorFn } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  // Cookie-based sessions: never persist access/refresh tokens in localStorage.
  const apiRequest = req.clone({ withCredentials: true });
  return next(apiRequest);
};
