import { inject, Service, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage } from '../models/personnage/Personnage';
import { filter, from, map, mergeAll, mergeMap, Observable, switchMap, tap, toArray } from 'rxjs';
import { DataProvider } from './dataProvider';
import { PersonnageAddiction } from '../models/personnage/PersonnageAddiction';

@Service()
export class PersonnageService {
  readonly dataProvider = inject(DataProvider);
  private _cacheSize = signal<number>(0);
  public readonly cacheSize = this._cacheSize.asReadonly();

  public synchroniser() {
    return from(Preferences.keys()).pipe(
      map((k) => k.keys),
      mergeAll(),
      mergeMap((k) => this.loadFromCache(k)),
      filter(Boolean),
      toArray(),
      switchMap((persos) => this.dataProvider.synchro(persos)),
      tap((result) => this._cacheSize.set(result.length)),
      mergeAll(),
      tap((perso) => this.save(perso)),
    );
  }

  public clearCache() {
    Preferences.clear().then(() => console.log('cache vidé'));
  }

  public update(personnage: Personnage) {
    return this.loadFromCache(personnage.identifiant).pipe(
      map((local) => {
        if (local === null || this.doitEtreMisAJourEnLocal(personnage, local)) {
          this.save(personnage);
          return personnage;
        }
        return local;
      }),
    );
  }

  private doitEtreMisAJourEnLocal(local: Personnage, distant: Personnage): boolean {
    const dateDistant = new Date(distant.dateMAJ);
    const dateLocal = new Date(local.dateMAJ);
    return dateDistant.getTime() < dateLocal.getTime();
  }

  public save(personnage: Personnage) {
    personnage.dateMAJ = new Date();
    Preferences.set({
      key: personnage.identifiant.toLocaleLowerCase(),
      value: JSON.stringify(personnage),
    });
  }

  public loadFromCache(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant.toLocaleLowerCase() })).pipe(
      map((ret) => ret.value ?? null),
      map((value) => this.deserialiserPersonnage(value)),
    );
  }

  private deserialiserPersonnage(json: string | null) {
    if (!json) {
      return null;
    }
    const perso = JSON.parse(json) as Personnage;
    perso.addictions.forEach(this.deserialiserPersonnageAddiction);
    perso.dateMAJ = new Date(perso.dateMAJ);
    perso.solde = perso.solde ?? 0;
    perso.addictions = perso.addictions ?? [];
    perso.classes = perso.classes ?? [];
    perso.transactions = perso.transactions ?? [];
    return perso;
  }

  private deserialiserPersonnageAddiction(addiction: PersonnageAddiction) {
    addiction.dernierePrise = !!addiction.dernierePrise ? new Date(addiction.dernierePrise) : null;
    return addiction;
  }
}
