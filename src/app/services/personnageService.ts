import { inject, Service, signal } from '@angular/core';
import { Preferences, RemoveOptions } from '@capacitor/preferences';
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
import { NetworkService } from './network-service';
import { deserialiserPersonnage } from '../util';

@Service()
export class PersonnageService {
  readonly dataProvider = inject(DataProvider);
  private _networkService = inject(NetworkService);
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
    from(Preferences.keys()).pipe(
      map((k) => k.keys),
      mergeAll(),
      filter((key) => key.startsWith('perso_')),
      tap((key) => Preferences.remove({ key: key } satisfies RemoveOptions)),
      mergeAll(),
      tap(() => console.log('cache personnage vidé')),
    );
  }

  public saveModifications(personnage: Personnage) {
    return this.dataProvider
      .updatePersonnage(personnage)
      .pipe(tap((updated) => this.updateCache(updated, true)));
  }

  public updateCache(personnage: Personnage | null, fromDistant?: boolean) {
    if (personnage == null) {
      return of(null);
    }
    if (!fromDistant) {
      personnage.dateMAJ = new Date();
      return from(this.save(personnage)).pipe(
        switchMap(() => this.loadFromCache(personnage.identifiant)),
      );
    }

    if (this.dataProvider.needSynchro() && !this._networkService.horsLigne()) {
      console.warn('new synchro');
      return this.synchroniser().pipe(
        filter((p) => p.identifiant == personnage.identifiant),
        map((p) => deserialiserPersonnage(p)),
      );
    }

    this.save(personnage);
    return of(deserialiserPersonnage(personnage));
  }

  private save(personnage: Personnage) {
    return Preferences.set({
      key: 'perso_' + personnage.identifiant.toLocaleLowerCase(),
      value: JSON.stringify(personnage),
    });
  }

  public loadFromCache(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: 'perso_' + identifiant.toLocaleLowerCase() })).pipe(
      map((ret) => ret.value ?? null),
      map((json) => {
        if (!json) {
          return null;
        }
        return JSON.parse(json) as Personnage;
      }),
      map((value) => deserialiserPersonnage(value)),
    );
  }
}
