import { Component, computed, input } from '@angular/core';
import { EffetAddiction } from '../../models/addiction/EffetAddiction';

@Component({
  imports: [],
  selector: 'app-effet-manque',
  template: `
    @if (effet().pv) {
      <div>{{ effet().pv }} PV MAX</div>
    }
    @if (effet().texteMecanique) {
      <div>{{ effet().texteMecanique }}</div>
    }
    <div>{{ effet().textRP }}</div>
    @if (effet().agonie) {
      <h2 class="alerte">AGONIE</h2>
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
  readonly effet = input.required<EffetAddiction>();
  readonly agonie = computed<boolean>(() => this.effet().pv <= -3);
}
