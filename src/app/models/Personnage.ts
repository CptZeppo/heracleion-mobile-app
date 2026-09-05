import { Addiction } from './Addiction';

export interface Personnage {
  identifiant: string;
  nom: string;
  type: 'Humain' | 'I.A.';
  famille: 'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
  archétype: 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
  alcool: Addiction;
  drogue: Addiction;
  jeuArgent: Addiction;
  sexe: Addiction;
  lastUpdate: Date;
}
