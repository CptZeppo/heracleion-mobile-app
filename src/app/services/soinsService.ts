import { computed, effect, inject, Service, signal } from '@angular/core';
import { HorlogeService } from './horlogeService';
import { tap } from 'rxjs';
import {
  Consequence,
  CONSEQUENCES_HUMAIN,
  CONSEQUENCES_IA,
  MORT,
} from '../models/soins/consequence';
import { DialogConfirmation } from '../dialog-confirmation/dialog-confirmation';
import { MatDialog } from '@angular/material/dialog';
import { SessionService } from './sessionService';
import { TypePerso } from '../models/personnage/Personnage';
import { milliSecsToMinutes, plusXMinutes } from '../util';
import { PersonnageSequelle, TypeSequelle } from '../models/personnage/PersonnageSequelle';
import { NotificationService } from './notificationService';

@Service()
export class SoinsService {
  private readonly _notificationService = inject(NotificationService);
  private readonly _sessionService = inject(SessionService);
  private readonly _dialog = inject(MatDialog);
  private readonly _horlogeMinute = inject(HorlogeService).horlogeMinute.pipe(
    tap(() => this.updateTimers()),
  );
  private readonly perso = this._sessionService.personnage;

  public convalescence = signal<number>(0);

  public sequelles = computed(() => {
    const perso = this.perso();
    if (!perso) {
      return [];
    }
    const consequences = this.getConsequences(perso.type);
    return perso.sequelles
      .map((seq) => consequences.find((c) => c.typeSequelle === seq.type))
      .filter((c) => !!c);
  });

  private readonly setTimer = effect(() => {
    const perso = this.perso();
    if (perso) {
      this.setTimerConvalescence(perso.dateFinConvalescence);
    }
  });

  private updateTimers() {
    if (this.convalescence() > 0) {
      this.convalescence.update((v) => v - 1);
    }
  }

  constructor() {
    this._horlogeMinute.subscribe();
  }

  public getConsequences(typePerso: TypePerso | null) {
    return typePerso === 'HUMAIN' ? CONSEQUENCES_HUMAIN : CONSEQUENCES_IA;
  }

  public afficherConsequence(nbConsequence: number, consequences: Consequence[]) {
    const result = this.getConsequencesAleatoires(nbConsequence, [...consequences]);
    this._dialog.open(DialogConfirmation, {
      data: {
        titre: 'Conséquences pour le patient',
        corps: this.toHtml(result),
      },
    });
    return result;
  }

  private toHtml(consequences: Consequence[]) {
    return consequences
      .map((sequelle) => {
        return `<details>
        <summary>${sequelle.nom}</summary>
        ${sequelle.description}
      </details>
`;
      })
      .join("");
  }

  private getConsequencesAleatoires(nbConsequence: number, consequences: Consequence[]) {
    let result: Consequence[] = [];
    for (let i = 0; i < nbConsequence; i++) {
      const ind = Math.floor(Math.random() * consequences.length);
      const spliceResult = consequences.splice(ind, 1);
      if (spliceResult[0] === MORT) {
        return spliceResult;
      }
      result = [...result, ...spliceResult];
    }
    return result;
  }

  private setTimerConvalescence(dateFinConvalescence: Date | null) {
    if (!dateFinConvalescence) {
      this.convalescence.set(0);
      return;
    }
    const diff = milliSecsToMinutes(dateFinConvalescence.getTime() - new Date().getTime());
    if (diff < 0) {
      this.convalescence.set(0);
      return;
    }
    this.convalescence.set(diff);
    this.sendNotif(dateFinConvalescence);
  }

  newConvalescence(sequelles: TypeSequelle[], isChirurgie: boolean) {
    console.warn(sequelles);
    const perso = this.perso();
    if (!perso) {
      return;
    }
    const minutes = isChirurgie ? 60 : 5;
    const dateFinConvalescence = new Date(plusXMinutes(minutes));
    perso.sequelles = sequelles.map((type) => {
      return {
        type: type,
      } satisfies PersonnageSequelle as PersonnageSequelle;
    });
    perso.dateFinConvalescence = dateFinConvalescence;
    this._sessionService.update(perso);
  }

  private sendNotif(dateFinConvalescence: Date) {
    this._notificationService.sendNotifConvalescence(dateFinConvalescence);
  }
}
