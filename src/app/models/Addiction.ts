import { Signal, WritableSignal } from '@angular/core';
import { EffetAddiction } from './EffetAddiction';

export interface Addiction {
  nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe';
  active: boolean;
  momentDernierePrise: Date | null;
  timer: WritableSignal<number>;
  manque: Signal<boolean>;
  effet: Signal<EffetAddiction>;
  doses: Signal<number>;
  nbManquePrecedent: number;
}
