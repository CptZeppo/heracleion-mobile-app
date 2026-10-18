import { computed, inject, Service, signal } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { PersonnageService } from './personnageService';
import { tap } from 'rxjs';
import { Router } from '@angular/router';

@Service()
export class SessionService {
  private readonly _personnage = signal<Personnage | null>(null);
  readonly personnage = this._personnage.asReadonly();
  readonly estConnecte = computed(() => !!this.personnage());

  private readonly personnageService = inject(PersonnageService);
  private readonly _router = inject(Router);

  public connexion(identifiant: string) {
    return this.personnageService
      .findByIdentifiant(identifiant)
      .pipe(tap((perso) => this._personnage.set(perso)));
  }

  public deconnexion() {
    this._personnage.set(null);
    this._router.navigate(['/']);
  }

  public update(newPerso: Personnage) {
    newPerso.dateMAJ = new Date();
    this._personnage.set({
      ...newPerso,
    });
    this.personnageService.update(newPerso);
  }
}
