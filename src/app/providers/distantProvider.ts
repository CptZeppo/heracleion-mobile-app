import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { HttpClient } from '@angular/common/http';
import { prodider } from './provider-interface';
import { Observable } from 'rxjs';
import { PersonnagesDto } from './dtos/personnagesDto';
import { environment } from '../../environments/environment';

@Service()
export class DistantProvider implements prodider {
  private _http = inject(HttpClient);

  getPersonnagesDto(persos: Personnage[]): Observable<PersonnagesDto> {
    return this._http.post<PersonnagesDto>(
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
}
