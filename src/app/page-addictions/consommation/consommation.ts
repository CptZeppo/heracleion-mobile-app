import { Component, computed, inject, input } from '@angular/core';
import { Addiction } from '../../models/Addiction';
import { MatButton } from '@angular/material/button';
import { AddictionService } from '../../services/addictionService';

@Component({
  imports: [MatButton],
  selector: 'app-consommation',
  template: `
    <p>{{ getTexteDose() }}</p>
    @if (addiction()) {
      <button (click)="conso()" matButton="filled">{{ getTexteBouton() }}</button>
    }
  `,
  styles: [``],
})
export class Consommation {
  readonly addiction = input<Addiction | null>(null);
  readonly dose = computed(() => this.addiction()?.surdose ?? 0);
  private readonly _service = inject(AddictionService);

  conso() {
    const addiction = this.addiction();
    if (!addiction) {
      return;
    }
    this._service.consommation(addiction);
  }

  protected getTexteBouton() {
    const addiction = this.addiction();
    if (!addiction) {
      return '';
    }
    switch (addiction.nom) {
      case 'Alcool':
      case 'Drogue': {
        return 'Consommation';
      }
      case "Jeu d'Argent":
      case 'Sexe': {
        return 'Prestation';
      }
    }
  }

  protected getTexteDose() {
    const addiction = this.addiction();
    const dose = this.dose();
    if (!dose || !addiction) {
      return '';
    }
    if (dose <= 0) {
      return '';
    }

    let ordinal;
    if (dose == 1) {
      ordinal = '1ere';
    } else {
      ordinal = `${dose}ème`;
    }

    switch (addiction.nom) {
      case 'Alcool':
      case 'Drogue': {
        return `${ordinal} dose`;
      }
      case "Jeu d'Argent": {
        return `${ordinal} partie`;
      }
      case 'Sexe': {
        return `${ordinal} passe`;
      }
    }
  }
}
