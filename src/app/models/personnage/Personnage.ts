import { PersonnageAddiction } from './PersonnageAddiction';
import { PersonnageClasse } from './PersonnageClasse';
import { Transaction } from '../argent/transaction';
import { ResumePersonnageDto } from './ResumePersonnageDto';

export interface Personnage extends ResumePersonnageDto {
  identifiant: string;
  addictions: PersonnageAddiction[];
  classes: PersonnageClasse[];
  solde: number;
  transactions: Transaction[];
  dateMAJ: Date;
  dateFinConvalescence: Date | null;
  sequelles: number[];
}

export type Famille =
  'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
export type TypePerso = 'HUMAIN' | 'IA';
