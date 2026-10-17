import { Component, computed, inject, input } from '@angular/core';
import { Addiction } from '../../models/Addiction';
import { MatButton } from '@angular/material/button';
import { AddictionService } from '../../services/addictionService';
import { MatDialog } from '@angular/material/dialog';
import { DialogConfirmation } from '../../dialog-confirmation/dialog-confirmation';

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
  readonly doses = computed(() => this.addiction()?.doses() ?? 0);
  private readonly _service = inject(AddictionService);
  private readonly _dialog = inject(MatDialog);

  conso() {
    const addiction = this.addiction();
    if (!addiction) {
      return;
    }

    this._dialog
      .open(DialogConfirmation, {
        data: { corps: this.getTexteConfirmation(addiction.nom), annuler: 'Annuler' },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this._service.consommation(addiction);
        }
      });
  }

  private getTexteConfirmation(nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe') {
    let substance;
    let texte;
    switch (nom) {
      case 'Alcool':
      case 'Drogue': {
        texte = `prise d'une dose`;
        break;
      }
      case "Jeu d'Argent":
      case 'Sexe': {
        texte = `participation a une`;
        break;
      }
    }

    switch (nom) {
      case 'Alcool': {
        substance = 'alcool';
        break;
      }
      case 'Drogue': {
        substance = 'drogue';
        break;
      }
      case "Jeu d'Argent": {
        substance = 'partie';
        break;
      }
      case 'Sexe': {
        substance = 'passe';
        break;
      }
    }
    return `Confirmez-vous la ${texte} <span class='texte-secondary'>${substance}</span> ?`;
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
    const dose = this.doses();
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
