import { inject, Service, signal } from '@angular/core';
import { Personnage } from '../models/Personnage';
import { PersonnageService } from './personnageService';
import { tap } from 'rxjs';

@Service()
export class SessionService {
  readonly personnage = signal<Personnage | null>(null);

  private readonly personnageService = inject(PersonnageService);

  public connexion(identifiant: string) {
    return this.personnageService
      .findByIdentifiant(identifiant)
      .pipe(tap((perso) => this.personnage.set(perso)));
  }
}
