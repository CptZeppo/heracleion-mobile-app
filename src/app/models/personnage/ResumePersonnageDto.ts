import { Famille, TypePerso } from './Personnage';

export interface ResumePersonnageDto {
  nom: string;
  type: TypePerso;
  famille: Famille;
}
