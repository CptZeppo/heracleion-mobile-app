import { inject, Service, signal } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { PersonnageService } from './personnageService';
import { tap } from 'rxjs';

@Service()
export class SessionService {
  private readonly _personnage = signal<Personnage | null>(null);
  readonly personnage = this._personnage.asReadonly();

  private readonly personnageService = inject(PersonnageService);

  public connexion(identifiant: string) {
    return this.personnageService
      .findByIdentifiant(identifiant)
      .pipe(tap((perso) => this._personnage.set(perso)));
  }

  public update(newPerso: Personnage) {
    newPerso.dateMAJ = new Date();
    this._personnage.set({
      ...newPerso,
    });
    this.personnageService.update(newPerso);
  }
}
