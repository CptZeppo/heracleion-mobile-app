export interface Personnage {
  identifiant: string;
  nom: string;
  type: 'Humain' | 'IA';
  famille: 'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
  archetype: 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
  dernierePriseAlcool: Date | null;
  dosesAlcool: number;
  addictionAlcool: boolean;
  dernierePriseDrogue: Date | null;
  dosesDrogue: number;
  addictionDrogue: boolean;
  dernierePriseJeuArgent: Date | null;
  dosesJeuArgent: number;
  addictionJeuArgent: boolean;
  dernierePriseSexe: Date | null;
  dosesSexe: number;
  addictionSexe: boolean;
  dateMAJ: Date;
}
