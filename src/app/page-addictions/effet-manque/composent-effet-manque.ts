import { Component, computed, input } from '@angular/core';
import { EffetManque } from '../../models/EffetManque';

@Component({
  imports: [],
  selector: 'app-effet-manque',
  template: `
    <div>Effet : PV {{ effet().pv }} CA {{ effet().ca }}</div>
    @if (effet().pv <= -3) {
      <h2 [class.alerte]="agonie()">AGONIE</h2>
    }
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        background-color: var(--mat-sys-surface-container-low);
      }
    `,
  ],
})
export class ComposentEffetManque {
  readonly effet = input<EffetManque>({ pv: 0, ca: 0 } satisfies EffetManque);
  readonly agonie = computed<boolean>(() => this.effet().pv <= -3);
}
