import { Signal, WritableSignal } from '@angular/core';
import { EffetAddiction } from './EffetAddiction';

export interface Addiction {
  nom: TypeAddiction;
  active: boolean;
  momentDernierePrise: Date | null;
  timer: WritableSignal<number>;
  manque: Signal<boolean>;
  effet: Signal<EffetAddiction>;
  doses: Signal<number>;
  nbManquePrecedent: number;
}

export type TypeAddiction = 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe';
