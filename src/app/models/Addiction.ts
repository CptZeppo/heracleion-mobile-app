import { Signal } from '@angular/core';
import { EtatManque } from './EtatManque';

export interface Addiction {
  nom: string;
  active: boolean;
  momentDeManque: Date | null;
  timer: Signal<number>;
  etat: Signal<EtatManque>;
}
