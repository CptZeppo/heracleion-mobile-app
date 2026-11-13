import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { HttpClient } from '@angular/common/http';
import { prodider } from './provider-interface';
import { Observable, of } from 'rxjs';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { environment } from '../../environments/environment';
import { Credistick } from '../models/argent/credistick';

@Service()
export class DistantProvider implements prodider {
  private _http = inject(HttpClient);

  getPersonnagesDto(persos: Personnage[]): Observable<PersonnagesEmbedded> {
    return this._http.post<PersonnagesEmbedded>(
      `${environment.backendUrl}/api/personnages/synchro`,
      persos,
    );
  }

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null> {
    return this._http.get<Personnage>(
      `${environment.backendUrl}/api/personnages/search/findByIdentifiantJoueur`,
      {
        params: {
          identifiant: identifiant,
        },
      },
    );
  }

  findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null> {
    return of(null);
  }
}
