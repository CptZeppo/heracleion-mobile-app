import { Component, computed, input } from '@angular/core';
import { EffetManque } from '../models/EffetManque';

@Component({
  imports: [],
  selector: 'app-effet-manque',
  styleUrl: './composent-effet-manque.scss',
  templateUrl: './composent-effet-manque.html',
})
export class ComposentEffetManque {
  readonly effet = input<EffetManque>({ pv: 0, ca: 0 } satisfies EffetManque);
  readonly agonie = computed<boolean>(() => this.effet().pv <= -3);
}
