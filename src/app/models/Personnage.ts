export interface Personnage {
  identifiant: string;
  nom: string;
  type: 'Humain' | 'IA';
  famille: 'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
  archetype: 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
  momentManqueAlcool: Date | null;
  surdoseAlcool: number;
  momentManqueDrogue: Date | null;
  surdoseDrogue: number;
  momentManqueJeuArgent: Date | null;
  surdoseJeuArgent: number;
  momentManqueSexe: Date | null;
  surdoseSexe: number;
  dateMAJ: Date;
}
