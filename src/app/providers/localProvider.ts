import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { catchError, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { prodider } from './provider-interface';
import { PersonnagesDto } from './dtos/personnagesDto';

@Service()
export class LocalProvider implements prodider {
  private _http = inject(HttpClient);

  private readonly base = '/local_data';

  getPersonnagesDto(persos: Personnage[]) {
    if (persos && persos.length > 0) {
      return of({
        _embedded: {
          personnages: persos,
        },
      } satisfies PersonnagesDto as PersonnagesDto);
    }
    return this._http.get<PersonnagesDto>(`${this.base}/synchro.json`).pipe(
      catchError((e) => {
        console.error(e);
        return of({
          _embedded: {
            personnages: [],
          },
        } satisfies PersonnagesDto as PersonnagesDto);
      }),
    );
  }

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null> {
    return of(null);
  }
}
