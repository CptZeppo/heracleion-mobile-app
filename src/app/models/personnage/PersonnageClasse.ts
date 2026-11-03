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

export type Archetype = 'ADMINISTRATEUR' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
export type TypeClasse = 'ADMINISTRATEUR' | 'Chercheur' | 'Soldat' | 'Artisan' | 'Ingénieur';
