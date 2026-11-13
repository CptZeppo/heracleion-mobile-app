import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SessionService } from './services/sessionService';

export const estConnecterGuard: CanActivateFn = (route, state) => {
  const _sessionService = inject(SessionService);
  const _router = inject(Router);
  const estConnecte = _sessionService.estConnecte();
  if (estConnecte) {
    return true;
  }
  _router.navigate(['/']);
  return false;
};
