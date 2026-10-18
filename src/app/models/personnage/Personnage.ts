import { PersonnageAddiction } from './PersonnageAddiction';

export interface Personnage {
  identifiant: string;
  nom: string;
  type: TypePerso;
  famille: Famille;
  archetype: Archetype;
  alcool: PersonnageAddiction;
  drogue: PersonnageAddiction;
  jeuArgent: PersonnageAddiction;
  sexe: PersonnageAddiction;
  dateMAJ: Date;
}

export type Famille =
  'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
export type Archetype = 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
export type TypePerso = 'Humain' | 'IA';
