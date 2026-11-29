import { inject, Service, signal } from '@angular/core';
import { HorlogeService } from './horlogeService';
import { tap } from 'rxjs';
import { Consequence } from '../models/soins/consequence';
import { DialogConfirmation } from '../dialog-confirmation/dialog-confirmation';
import { MatDialog } from '@angular/material/dialog';

@Service()
export class SoinsService {
  private readonly _dialog = inject(MatDialog);
  private readonly _horlogeMinute = inject(HorlogeService).horloge.pipe(
    tap(() => this.updateTimers()),
  );

  public convalescence = signal<number>(0);

  private updateTimers() {
    if (this.convalescence() >= 0) {
      this.convalescence.update((v) => v - 1);
    }
  }

  constructor() {
    this._horlogeMinute.subscribe();
  }

  public afficherConsequence(nbConsequence: number, consequences: Consequence[]) {
    const result = this.getConsequencesAleatoires(nbConsequence, consequences);
    const html = result
      .map((c) => '<b>' + c.nom + ':</b> <br/> ' + c.description)
      .join('<br/><br/>');
    this._dialog.open(DialogConfirmation, {
      data: { titre: 'Conséquences pour le patient', corps: html },
    });
    return result;
  }

  private getConsequencesAleatoires(nbConsequence: number, consequences: Consequence[]) {
    let result: Consequence[] = [];
    for (let i = 0; i < nbConsequence; i++) {
      const ind = Math.floor(Math.random() * consequences.length);
      const spliceResult = consequences.splice(ind, 1);
      if (spliceResult[0].nom === 'Mort') {
        return spliceResult;
      }
      result = [...result, ...spliceResult];
    }
    return result;
  }
}
