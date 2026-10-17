export interface Personnage {
  identifiant: string;
  nom: string;
  type: 'Humain' | 'IA';
  famille: 'Karchenko' | 'Lancaster' | 'Maguyuk' | 'Reisenbach' | 'Scarlese' | 'Indépendant';
  archetype: 'Administrateur' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
  alcool: PersonnageAddiction;
  drogue: PersonnageAddiction;
  jeuArgent: PersonnageAddiction;
  sexe: PersonnageAddiction;
  dateMAJ: Date;
}

export interface PersonnageAddiction {
  active: boolean;
  dernierePrise: Date | null;
  doses: number;
  nbManquePrecedent: number;
}
