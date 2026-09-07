import { Signal } from '@angular/core';
import { EtatManque } from './EtatManque';
import { EffetManque } from './EffetManque';

export interface Addiction {
  nom: string;
  active: boolean;
  momentDeManque: Date | null;
  timer: Signal<number>;
  etat: Signal<EtatManque>;
  effet: Signal<EffetManque>;
}
