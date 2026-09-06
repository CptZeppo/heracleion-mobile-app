import { Signal } from '@angular/core';

export interface Addiction {
  nom: string;
  active: boolean;
  momentDeManque: Date | null;
  timer: Signal<Date>;
}
