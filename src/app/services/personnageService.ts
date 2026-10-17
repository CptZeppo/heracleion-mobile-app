import { Service, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage } from '../models/Personnage';
import { from, map, Observable } from 'rxjs';

@Service()
export class PersonnageService {
  readonly horsLigne = signal<boolean>(false);
  readonly aEnvoyerAuServer = signal<Map<string, Personnage>>(new Map<string, Personnage>());

  public synchroniser(personnages: Personnage[]) {
    personnages.forEach((perso) => this.update(perso));
  }

  public update(personnage: Personnage) {
    this.findByIdentifiant(personnage.identifiant)
      .pipe(
        map((local) => {
          if (local === null || this.doitEtreMisAJourEnLocal(personnage, local)) {
            this.save(personnage);
          }
        }),
      )
      .subscribe();
  }

  private doitEtreMisAJourEnLocal(local: Personnage, distant: Personnage): boolean {
    const dateDistant = new Date(distant.dateMAJ);
    const dateLocal = new Date(local.dateMAJ);
    return dateDistant.getTime() < dateLocal.getTime();
  }

  public save(personnage: Personnage) {
    personnage.dateMAJ = new Date();
    Preferences.set({
      key: personnage.identifiant,
      value: JSON.stringify(personnage),
    });
    if (this.horsLigne()) {
      this.aEnvoyerAuServer.update(map => map.set(personnage.identifiant, personnage));
    } else {
      this.aEnvoyerAuServer.update(map => {
        map.delete(personnage.identifiant);
        return map;
      });
    }
  }

  public findByIdentifiant(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant })).pipe(
      map((ret) => ret.value ?? null),
      map((value) => this.deserialiserPersonnage(value)),
    );
  }

  private deserialiserPersonnage(json: string | null) {
    if (!json) {
      return null;
    }
    const perso = JSON.parse(json) as Personnage;
    perso.dernierePriseAlcool = perso.dernierePriseAlcool ? new Date(perso.dernierePriseAlcool) : null;
    perso.dernierePriseDrogue = perso.dernierePriseDrogue ? new Date(perso.dernierePriseDrogue) : null;
    perso.dernierePriseJeuArgent = perso.dernierePriseJeuArgent
      ? new Date(perso.dernierePriseJeuArgent)
      : null;
    perso.dernierePriseSexe = perso.dernierePriseSexe ? new Date(perso.dernierePriseSexe) : null;
    return perso;
  }
}
