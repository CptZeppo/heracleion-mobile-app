import { inject, Service, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage } from '../models/personnage/Personnage';
import {
  filter,
  from,
  map,
  mergeAll,
  mergeMap,
  Observable,
  of,
  switchMap,
  tap,
  toArray,
} from 'rxjs';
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
      tap((perso) => this.updateCache(perso, true)),
    );
  }

  public clearCache() {
    Preferences.clear().then(() => console.log('cache vidé'));
  }

  public saveModifications(personnage: Personnage) {
    return this.dataProvider
      .updatePersonnage(personnage)
      .pipe(tap((updated) => this.updateCache(updated)));
  }

  public updateCache(personnage: Personnage | null, fromDistant?: boolean) {
    if (personnage == null) {
      return of(null);
    }
    if (fromDistant) {
      this.save(personnage);
      return of(this.deserialiserPersonnage(personnage));
    }
    personnage.dateMAJ = new Date();
    return from(this.save(personnage)).pipe(
      switchMap(() => this.loadFromCache(personnage.identifiant)),
    );
  }

  private save(personnage: Personnage) {
    return Preferences.set({
      key: personnage.identifiant.toLocaleLowerCase(),
      value: JSON.stringify(personnage),
    });
  }

  public loadFromCache(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant.toLocaleLowerCase() })).pipe(
      map((ret) => ret.value ?? null),
      map((json) => {
        if (!json) {
          return null;
        }
        return JSON.parse(json) as Personnage;
      }),
      map((value) => this.deserialiserPersonnage(value)),
    );
  }

  private deserialiserPersonnage(perso: Personnage | null) {
    if (!perso) {
      return null;
    }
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
