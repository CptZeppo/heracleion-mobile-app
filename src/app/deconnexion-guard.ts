import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { SessionService } from './services/sessionService';

export const deconnexionGuard: CanActivateFn = (route, state) => {
  const _sessionService = inject(SessionService);
  if (_sessionService.estConnecte()) {
    _sessionService.deconnexion();
  }
  return true;
};
