import { Personnage } from '../models/personnage/Personnage';
import { Observable } from 'rxjs';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { Credistick } from '../models/argent/credistick';
import { NewTransactionDto } from '../models/argent/newTransactionDto';

export interface prodider {
  getPersonnagesDto(persos: Personnage[]): Observable<PersonnagesEmbedded>;

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null>;

  updatePersonnage(personnage: Personnage): Observable<Personnage>;

  findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null>;

  sendNewTransaction(newTransaction: NewTransactionDto): Observable<string>;

  ping(): Observable<string>;
}
