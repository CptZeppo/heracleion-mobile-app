import { Signal, WritableSignal } from '@angular/core';
import { EtatManque } from './EtatManque';
import { EffetManque } from './EffetManque';

export interface Addiction {
  nom: string;
  active: boolean;
  momentDeManque: Date | null;
  timer: WritableSignal<number>;
  etat: Signal<EtatManque>;
  effet: Signal<EffetManque>;
}
