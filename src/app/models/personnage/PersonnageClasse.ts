export interface PersonnageClasse {
  type: TypeClasse;
  archetype: Archetype;
  rang: number;
  competences: Competence[];
}

export interface Competence {
  nom: string;
  effet: string;
}

export type Archetype = 'ADMINISTRATEUR' | 'CHERCHEUR' | 'SOLDAT' | 'ARTISAN' | 'INGENIEUR';
export type TypeClasse =
  | 'JURISTE'
  | 'COMMERCIAL'
  | 'MEDECIN'
  | 'HACKER'
  | 'INFANTERIE'
  | 'TACTICIEN'
  | 'DISTILLATION'
  | 'CHIMIE'
  | 'MECANICIEN'
  | 'ROBOTICIEN';
