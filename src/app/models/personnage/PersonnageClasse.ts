export interface PersonnageClasse {
  type: string;
  archetype: 'FAMILLE' | string;
  rang: number;
  competences: Competence[];
}

export interface Competence {
  nom: string;
  effet: string;
}
