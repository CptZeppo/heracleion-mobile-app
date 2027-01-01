import { PersonnageAddiction } from './PersonnageAddiction';
import { PersonnageClasse } from './PersonnageClasse';
import { Transaction } from '../argent/transaction';
import { ResumePersonnageDto } from './ResumePersonnageDto';
import { PersonnageSequelle } from './PersonnageSequelle';

export interface Personnage extends ResumePersonnageDto {
  identifiant: string;
  addictions: PersonnageAddiction[];
  classes: PersonnageClasse[];
  solde: number;
  transactions: Transaction[];
  dateMAJ: Date;
  dateFinConvalescence: Date | null;
  sequelles: PersonnageSequelle[];
  dateContaminationSaleMort: Date | null;
}

export type Famille =
  'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
export type TypePerso = 'HUMAIN' | 'IA';
