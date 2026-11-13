import { Personnage } from './Personnage';

export interface PersonnagesEmbedded {
  _embedded: {
    personnages: Personnage[];
  };
}
