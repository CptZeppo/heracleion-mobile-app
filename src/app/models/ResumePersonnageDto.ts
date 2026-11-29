import { Famille, TypePerso } from './personnage/Personnage';

export interface ResumePersonnageDto {
  nom: string;
  type: TypePerso;
  famille: Famille;
  resumeAddictions: {
    nbAddictions: number;
    nbManques: number;
    malusPv: number;
    agonie: boolean;
  } | null ;
}
