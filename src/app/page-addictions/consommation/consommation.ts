import { Component, computed, inject, input } from '@angular/core';
import { Addiction, TypeAddiction } from '../../models/addiction/Addiction';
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
        data: { corps: this.getTexteConfirmation(addiction.type), annuler: 'Annuler' },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this._service.consommation(addiction);
        }
      });
  }

  private getTexteConfirmation(nom: TypeAddiction) {
    let substance;
    let texte;
    switch (nom) {
      case 'ALCOOL':
      case 'DROGUE': {
        texte = `prise d'une dose`;
        break;
      }
      case "JEUX_ARGENT":
      case 'SEXE': {
        texte = `participation a une`;
        break;
      }
    }

    switch (nom) {
      case 'ALCOOL': {
        substance = 'alcool';
        break;
      }
      case 'DROGUE': {
        substance = 'drogue';
        break;
      }
      case 'JEUX_ARGENT': {
        substance = 'partie';
        break;
      }
      case 'SEXE': {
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
    switch (addiction.type) {
      case 'ALCOOL':
      case 'DROGUE': {
        return 'Consommation';
      }
      case 'JEUX_ARGENT':
      case 'SEXE': {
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

    switch (addiction.type) {
      case 'ALCOOL':
      case 'DROGUE': {
        return `${ordinal} dose`;
      }
      case 'JEUX_ARGENT': {
        return `${ordinal} partie`;
      }
      case 'SEXE': {
        return `${ordinal} passe`;
      }
    }
  }
}
