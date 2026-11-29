import { inject, Service } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { catchError, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { prodider } from './provider-interface';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { Credistick } from '../models/argent/credistick';
import { environment } from '../../environments/environment';
import { NewTransactionDto } from '../models/argent/newTransactionDto';

@Service()
export class LocalProvider implements prodider {
  private _http = inject(HttpClient);

  private readonly base = `${environment.baseHref}/local_data`;

  getPersonnagesDto(persos: Personnage[]) {
    if (persos && persos.length > 0) {
      return of({
        _embedded: {
          personnages: persos,
        },
      } satisfies PersonnagesEmbedded as PersonnagesEmbedded);
    }
    return this._http.get<PersonnagesEmbedded>(`${this.base}/synchro.json`).pipe(
      catchError((e) => {
        console.error(e);
        return of({
          _embedded: {
            personnages: [],
          },
        } satisfies PersonnagesEmbedded as PersonnagesEmbedded);
      }),
    );
  }

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null> {
    return of(null);
  }

  updatePersonnage(personnage: Personnage): Observable<Personnage> {
    return of(personnage);
  }

  findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null> {
    if (!environment.prod) {
      return of({
        identifiant: '0',
        solde: 20,
        transactions: [],
      } satisfies Credistick as Credistick);
    }
    return of(null);
  }

  sendNewTransaction(newTransaction: NewTransactionDto): Observable<string> {
    return of("impossible d'effectuer le mouvement");
  }

  ping() {
    return of("pong");
  }
}
