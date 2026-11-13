import { Signal, WritableSignal } from '@angular/core';
import { EffetAddiction } from './EffetAddiction';

export interface Addiction {
  type: TypeAddiction;
  nom: String;
  active: boolean;
  momentDernierePrise: Date | null;
  timer: WritableSignal<number>;
  manque: Signal<boolean>;
  effet: Signal<EffetAddiction>;
  doses: Signal<number>;
  nbManquePrecedent: number;
}

export type TypeAddiction = 'ALCOOL' | 'DROGUE' | 'JEUX_ARGENT' | 'SEXE';
