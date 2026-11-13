import { Personnage } from '../models/personnage/Personnage';
import { Observable } from 'rxjs';
import { PersonnagesEmbedded } from '../models/personnage/personnagesEmbedded';
import { Credistick } from '../models/argent/credistick';

export interface prodider {
  getPersonnagesDto(persos: Personnage[]): Observable<PersonnagesEmbedded>;

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null>;

  findCredistickByIdentifiant(identifiant: string): Observable<Credistick | null>;
}
