import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { environment } from '../../environments/environment';
import { DistantProvider } from '../providers/distantProvider';
import { LocalProvider } from '../providers/localProvider';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { PersonnagesDto } from '../providers/dtos/personnagesDto';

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
        return of({
          _embedded: {
            personnages: [],
          },
        } satisfies PersonnagesDto as PersonnagesDto);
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
}
