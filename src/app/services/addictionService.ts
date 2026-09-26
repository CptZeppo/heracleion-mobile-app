import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { SessionService } from './sessionService';
import { Addiction } from '../models/Addiction';
import { EtatManque } from '../models/EtatManque';
import { EffetManque } from '../models/EffetManque';
import { environment } from '../../environments/environment';

@Service()
export class AddictionService {
  private readonly _sessionService = inject(SessionService);
  private readonly _horlogeMinute = setInterval(
    () => this.updateTimers(),
    environment.frequenceHorlogeEnSecondes * 1000,
  );

  readonly personnage = this._sessionService.personnage;
  readonly addictions = computed<Addiction[]>(() => {
    const perso = this.personnage();
    if (!perso) {
      return [];
    }
    return [
      this.creerAddiction('Alcool', perso.momentManqueAlcool, perso.surdoseAlcool),
      this.creerAddiction('Drogue', perso.momentManqueDrogue, perso.surdoseDrogue),
      this.creerAddiction("Jeu d'Argent", perso.momentManqueJeuArgent, perso.surdoseJeuArgent),
      this.creerAddiction('Sexe', perso.momentManqueSexe, perso.surdoseSexe),
    ];
  });

  readonly cumulEffet = computed<EffetManque>(() => {
    const cumul = { pv: 0, ca: 0 } satisfies EffetManque;
    this.addictions()
      .filter((a) => a.active)
      .map((a) => a.effet())
      .forEach((e) => {
        cumul.pv += e.pv;
        cumul.ca += e.ca;
      });
    return cumul;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this._horlogeMinute));
  }

  private updateTimers() {
    console.debug('tick');
    this.addictions().forEach((a) => {
      if (a.active) {
        a.timer.update((v) => v - 1);
      }
    });
  }

  private creerAddiction(
    nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe',
    momentManque: Date | null,
    surdose: number,
  ) {
    const tempsTimer = this.calculerDifferenceAvecMaintenant(momentManque);
    const signalTime = signal<number>(tempsTimer);
    const signalEtat = !!momentManque
      ? computed(() => this.getEtatManque(signalTime()))
      : signal<EtatManque>(EtatManque.Aucun);
    return {
      nom: nom,
      active: !!momentManque,
      momentDeManque: momentManque,
      timer: signalTime,
      etat: signalEtat,
      effet: computed(() => this.getEffet(signalEtat())),
      surdose: signalEtat() > EtatManque.Satisfait ? 0 : surdose,
    } satisfies Addiction;
  }

  private calculerDifferenceAvecMaintenant(momentManque: Date | null): number {
    if (!momentManque) {
      return 0;
    }
    const diff = momentManque.getTime() - new Date().getTime();
    return Math.trunc(diff / 1000 / 60);
  }

  private getEtatManque(tempsEnMinute: number) {
    const tempsEnHeure = tempsEnMinute / 60;
    if (tempsEnHeure <= -48) {
      return EtatManque.Letal;
    }
    if (tempsEnHeure <= -36) {
      return EtatManque.Drastique;
    }
    if (tempsEnHeure <= -34) {
      return EtatManque.Severe;
    }
    if (tempsEnHeure <= -12) {
      return EtatManque.Serieux;
    }
    if (tempsEnHeure < 0) {
      return EtatManque.Leger;
    }
    return EtatManque.Satisfait;
  }

  public getEffet(etat: EtatManque) {
    switch (etat) {
      case EtatManque.Aucun:
      case EtatManque.Satisfait:
        return { pv: 0, ca: 0 } satisfies EffetManque;
      case EtatManque.Leger:
        return { pv: -1, ca: 0 } satisfies EffetManque;
      case EtatManque.Serieux:
        return { pv: -1, ca: -1 } satisfies EffetManque;
      case EtatManque.Severe:
        return { pv: -2, ca: -1 } satisfies EffetManque;
      case EtatManque.Drastique:
        return { pv: -2, ca: -2 } satisfies EffetManque;
      case EtatManque.Letal:
        return { pv: -3, ca: -2 } satisfies EffetManque;
    }
  }

  consommation(addiction: Addiction) {
    const perso = this.personnage();
    if (!perso) {
      return;
    }
    const surDosage = addiction.etat() > EtatManque.Satisfait ? 1 : addiction.surdose + 1;
    const timerMax = new Date(new Date().getTime() + 12 * 60 * 60 * 1000); //+12h

    switch (addiction.nom) {
      case 'Alcool': {
        perso.momentManqueAlcool = timerMax;
        perso.surdoseAlcool = surDosage;
        break;
      }
      case 'Drogue': {
        perso.momentManqueDrogue = timerMax;
        perso.surdoseDrogue = surDosage;
        break;
      }
      case "Jeu d'Argent": {
        perso.momentManqueJeuArgent = timerMax;
        perso.surdoseJeuArgent = surDosage;
        break;
      }
      case 'Sexe': {
        perso.momentManqueSexe = timerMax;
        perso.surdoseSexe = surDosage;
        break;
      }
    }
    this._sessionService.update(perso);
  }
}
