import { Signal, WritableSignal } from '@angular/core';
import { EtatManque } from './EtatManque';
import { EffetManque } from './EffetManque';

export interface Addiction {
  nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe',
  active: boolean;
  momentDeManque: Date | null;
  timer: WritableSignal<number>;
  etat: Signal<EtatManque>;
  effet: Signal<EffetManque>;
  surdose: number;
}
