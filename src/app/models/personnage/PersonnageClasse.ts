export interface PersonnageClasse {
  type:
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
  archetype: 'FAMILLE' | string;
  rang: number;
  competences: Competence[];
}

export interface Competence {
  nom: string;
  effet: string;
}
