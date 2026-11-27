import { inject, Service } from '@angular/core';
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

  readonly prodider;

  constructor() {
    this.prodider = environment.backendUrl ? this._distant : this._local;
  }

  public synchro(persos: Personnage[]) {
    console.log('send for synchro', persos);
    return this.prodider.getPersonnagesDto(persos).pipe(
      catchError((e) => {
        console.error(e);
        console.warn('Passage sur les données locales');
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
      tap((result) => console.log('received from synchro', result)),
    );
  }

  public findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null> {
    return this.prodider.findByIdentifiantJoueur(identifiant).pipe(
      catchError((e) => {
        console.error(e);
        return of(null);
      }),
    );
  }

  public findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null> {
    return this.prodider.findCredistickByIdentifiant(identifiant).pipe(
      catchError((e) => {
        console.error(e);
        return of(null);
      }),
    );
  }

  public sendTransaction(dto: NewTransactionDto): Observable<string> {
    return this.prodider.sendNewTransaction(dto).pipe(
      catchError((error: Error) => {
        console.error(error);
        return of(error.message);
      }),
    );
  }

  updatePersonnage(personnage: Personnage) {
    return this.prodider.updatePersonnage(personnage).pipe(
      catchError((error: Error) => {
        console.error(error);
        return of(personnage);
      }),
    );
  }
}
