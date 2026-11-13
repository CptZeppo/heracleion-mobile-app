import { PersonnageAddiction } from './PersonnageAddiction';
import { PersonnageClasse } from './PersonnageClasse';
import { Transaction } from '../argent/transaction';

export interface Personnage {
  identifiantJoueur: string;
  nom: string;
  type: TypePerso;
  famille: Famille;
  addictions: PersonnageAddiction[];
  classes: PersonnageClasse[];
  solde: number;
  transactions: Transaction[];
  dateMAJ: Date;
}

export type Famille =
  'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
export type TypePerso = 'HUMAIN' | 'IA';
