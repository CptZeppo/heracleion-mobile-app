import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { HttpClient } from '@angular/common/http';
import { prodider } from './provider-interface';
import { Observable } from 'rxjs';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { environment } from '../../environments/environment';
import { Credistick } from '../models/argent/credistick';
import { NewTransactionDto } from '../models/argent/newTransactionDto';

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
    return this._http.get<Personnage>(`${environment.backendUrl}/api/personnages/${identifiant}`);
  }

  updatePersonnage(personnage: Personnage): Observable<Personnage> {
    return this._http.post<Personnage>(`${environment.backendUrl}/api/personnages`, personnage);
  }

  findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null> {
    return this._http.get<Credistick>(`${environment.backendUrl}/api/credisticks/${identifiant}`);
  }

  sendNewTransaction(newTransaction: NewTransactionDto): Observable<string> {
    return this._http.post<string>(`${environment.backendUrl}/api/transactions`, newTransaction);
  }

  ping() {
    return this._http.get<string>(`${environment.backendUrl}/api`);
  }
}
