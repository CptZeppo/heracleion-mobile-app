import { effect, inject, Service, signal } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { environment } from '../../environments/environment';
import { DistantProvider } from '../providers/distantProvider';
import { LocalProvider } from '../providers/localProvider';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { Credistick } from '../models/argent/credistick';
import { NewTransactionDto } from '../models/argent/newTransactionDto';

@Service()
export class DataProvider {
  private _distant = inject(DistantProvider);
  private _local = inject(LocalProvider);
  private _updloadFailed = signal<boolean>(false);
  public readonly needSynchro = this._updloadFailed.asReadonly();

  readonly provider;

  constructor() {
    this.provider = environment.backendUrl ? this._distant : this._local;
    const test = effect(() => console.warn('_updloadFailed', this._updloadFailed()));
  }

  public synchro(persos: Personnage[]) {
    console.log('send for synchro', persos);
    return this.provider.getPersonnagesDto(persos).pipe(
      tap(() => this._updloadFailed.set(false)),
      catchError((e) => {
        console.error(e);
        console.warn('Passage sur les données locales');
        this._updloadFailed.set(true);
        return this._local.getPersonnagesDto(persos).pipe(
          catchError((e) => {
            console.error(e);
            return of({
              _embedded: {
                personnages: [],
              },
            } satisfies PersonnagesEmbedded as PersonnagesEmbedded);
          }),
        );
      }),
      map((dto) => dto._embedded.personnages),
      tap((result) => {
        console.log('received from synchro', result);
      }),
    );
  }

  public findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null> {
    return this.provider.findByIdentifiantJoueur(identifiant).pipe(
      catchError((e) => {
        console.error(e);
        return of(null);
      }),
    );
  }

  public findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null> {
    return this.provider.findCredistickByIdentifiant(identifiant).pipe(
      catchError((e) => {
        console.error(e);
        return of(null);
      }),
    );
  }

  public sendTransaction(dto: NewTransactionDto): Observable<string> {
    return this.provider.sendNewTransaction(dto).pipe(
      catchError((error: Error) => {
        console.error(error);
        return of(error.message);
      }),
    );
  }

  updatePersonnage(personnage: Personnage) {
    return this.provider.updatePersonnage(personnage).pipe(
      catchError((error: Error) => {
        console.error(error);
        this._updloadFailed.set(true);
        return of(personnage);
      }),
    );
  }

  ping() {
    this.provider.ping().subscribe();
  }
}
