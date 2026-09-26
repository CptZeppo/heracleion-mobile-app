export interface Personnage {
  identifiant: string;
  nom: string;
  type: 'Humain' | 'I.A.';
  famille: 'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
  archetype: 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
  momentManqueAlcool: Date | null;
  momentManqueDrogue: Date | null;
  momentManqueJeuArgent: Date | null;
  momentManqueSexe: Date | null;
  lastUpdate: Date;
}
