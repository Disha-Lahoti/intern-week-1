import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(error => {
      console.error(`[API Error] ${req.method} ${req.url}:`, error.message);
      return throwError(() => error);
    })
  );
};
