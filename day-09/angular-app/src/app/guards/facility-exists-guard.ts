import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const facilityExistsGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    return router.createUrlTree(['/facilities']);
  }
  return true;
};
