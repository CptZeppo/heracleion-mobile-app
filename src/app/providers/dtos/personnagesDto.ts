import { Personnage } from '../../models/personnage/Personnage';

export interface PersonnagesDto {
  _embedded: {
    personnages: Personnage[];
  };
}
