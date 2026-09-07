import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { SessionService } from './sessionService';
import { Addiction } from '../models/Addiction';
import { EtatManque } from '../models/EtatManque';

@Service()
export class AddictionService {
  private readonly sessionService = inject(SessionService);
  private readonly horlogeMinute = setInterval(() => this.updateTimers(), 60000);

  readonly personnage = this.sessionService.personnage;
  readonly addictions = computed(() => {
    const perso = this.personnage();
    if (!perso) {
      return [];
    }
    return [
      this.creerAddiction('Alcool', perso.momentManqueAlcool),
      this.creerAddiction('Drogue', perso.momentManqueDrogue),
      this.creerAddiction("Jeu d'Argent", perso.momentManqueJeuArgent),
      this.creerAddiction('Sexe', perso.momentManqueSexe),
    ];
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this.horlogeMinute));
  }

  private updateTimers() {
    console.log('tick');
    this.addictions().forEach((a) => {
      if (a.active) {
        console.log(a.nom, a.timer());
        a.timer.update((v) => v - 1);
        console.log(a.nom, a.timer());
      }
    });
  }

  private creerAddiction(nom: string, momentManque: Date | null) {
    const tempsTimer = this.calculerDifferenceAvecMaintenant(momentManque);
    const etat = this.getEtatManque(tempsTimer);
    return {
      nom: nom,
      active: !!momentManque,
      momentDeManque: momentManque,
      timer: signal<number>(tempsTimer),
      etat: etat,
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
}
