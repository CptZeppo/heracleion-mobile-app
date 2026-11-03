import { PersonnageAddiction } from './PersonnageAddiction';
import { PersonnageClasse } from './PersonnageClasse';

export interface Personnage {
  identifiantJoueur: string;
  nom: string;
  type: TypePerso;
  famille: Famille;
  addictions: PersonnageAddiction[];
  classes: PersonnageClasse[];
  dateMAJ: Date;
}

export type Famille =
  'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
export type TypePerso = 'HUMAIN' | 'IA';
