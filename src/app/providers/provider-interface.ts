import { Personnage } from "../models/personnage/Personnage";
import { Observable } from 'rxjs';
import { PersonnagesDto } from './dtos/personnagesDto';

export interface prodider {
  getPersonnagesDto(persos: Personnage[]): Observable<PersonnagesDto>;

  findByIdentifiantJoueur(identifiant: string): Observable<Personnage | null>;
}
