import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { SessionService } from './sessionService';
import { Addiction } from '../models/Addiction';
import { EFFET_DEFAUT, EffetAddiction } from '../models/EffetAddiction';
import { environment } from '../../environments/environment';
import {
  EFFETS_DROGUES_ALCOOLS,
  EFFETS_JEUX_ARGENT,
  EFFETS_PASSES,
  EtatsAddiction,
} from '../models/EtatsAddiction';
import { MatDialog } from '@angular/material/dialog';
import { DialogConfirmation } from '../dialog-confirmation/dialog-confirmation';

@Service()
export class AddictionService {
  private readonly _sessionService = inject(SessionService);
  private readonly _dialog = inject(MatDialog);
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
      this.creerAddiction(
        'Alcool',
        perso.dernierePriseAlcool,
        perso.dosesAlcool,
        perso.addictionAlcool,
      ),
      this.creerAddiction(
        'Drogue',
        perso.dernierePriseDrogue,
        perso.dosesDrogue,
        perso.addictionDrogue,
      ),
      this.creerAddiction(
        "Jeu d'Argent",
        perso.dernierePriseJeuArgent,
        perso.dosesJeuArgent,
        perso.addictionJeuArgent,
      ),
      this.creerAddiction('Sexe', perso.dernierePriseSexe, perso.dosesSexe, perso.addictionSexe),
    ];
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
    doses: number,
    active: boolean,
  ) {
    const etats = this.getEtats(nom);
    const tempsTimer = this.calculerTimerManque(momentManque);
    const signalTime = signal<number>(tempsTimer);
    const signalDose = signal<number>(doses);
    const signalManque = computed(() => this.getEtatManque(signalTime()));

    return {
      nom: nom,
      active: active,
      momentDernierePrise: momentManque,
      timer: signalTime,
      manque: signalManque,
      effet: computed(() => this.getEffet(etats, signalManque(), signalDose())),
      doses: signalDose,
    } satisfies Addiction;
  }

  private getEtats(nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe'): EtatsAddiction {
    switch (nom) {
      case 'Alcool':
      case 'Drogue': {
        return EFFETS_DROGUES_ALCOOLS;
      }
      case "Jeu d'Argent": {
        return EFFETS_JEUX_ARGENT;
      }
      case 'Sexe': {
        return EFFETS_PASSES;
      }
    }
  }

  private getEffet(etats: EtatsAddiction, manque: boolean, doses: number): EffetAddiction {
    if (manque) {
      return etats.absenceDose;
    }
    if (doses === 1) {
      return etats.uneDose;
    }
    if (doses === 2) {
      return etats.deuxDose;
    }
    if (doses === 3) {
      return etats.troisDose;
    }
    if (doses === 4) {
      return etats.quatreDose;
    }
    return EFFET_DEFAUT;
  }

  private calculerDifferenceAvecMaintenant(momentPrise: Date | null): number {
    if (!momentPrise) {
      return 0;
    }
    const diff = new Date().getTime() - momentPrise.getTime();
    return Math.trunc(diff / 1000 / 60);
  }

  private calculerTimerManque(momentPrise: Date | null): number {
    if (!momentPrise) {
      return 0;
    }
    const momentManque = new Date(momentPrise.getTime() + 12 * 60 * 60 * 1000); //+12h
    const diff = momentManque.getTime() - new Date().getTime();
    return Math.trunc(diff / 1000 / 60);
  }

  private getEtatManque(tempsEnMinute: number) {
    const tempsEnHeure = tempsEnMinute / 60;
    return tempsEnHeure < 0;
  }

  consommation(addiction: Addiction) {
    const perso = this.personnage();
    if (!perso) {
      return;
    }

    let newDoses = addiction.doses();
    const tempsDepuisPrise = this.calculerDifferenceAvecMaintenant(addiction.momentDernierePrise);
    if (tempsDepuisPrise >= 12 * 60) {
      newDoses = 0;
    }

    newDoses = newDoses + 1;
    const nouvelleAddiction = !addiction.active && newDoses >= 2;
    if (nouvelleAddiction) {
      addiction.active = true;
    }

    switch (addiction.nom) {
      case 'Alcool': {
        perso.dernierePriseAlcool = new Date();
        perso.dosesAlcool = newDoses;
        perso.addictionAlcool = addiction.active;
        break;
      }
      case 'Drogue': {
        perso.dernierePriseDrogue = new Date();
        perso.dosesDrogue = newDoses;
        perso.addictionDrogue = addiction.active;
        break;
      }
      case "Jeu d'Argent": {
        perso.dernierePriseJeuArgent = new Date();
        perso.dosesJeuArgent = newDoses;
        perso.addictionJeuArgent = addiction.active;
        break;
      }
      case 'Sexe': {
        perso.dernierePriseSexe = new Date();
        perso.dosesSexe = newDoses;
        perso.addictionSexe = addiction.active;
        break;
      }
    }
    this._sessionService.update(perso);
    if (nouvelleAddiction) {
      this._dialog.open(DialogConfirmation, {
        data: { corps: this.getTexteNouvelleAddiction(addiction.nom), annuler: 'Annuler' },
      });
    }
  }

  private getTexteNouvelleAddiction(nom: 'Alcool' | 'Drogue' | "Jeu d'Argent" | 'Sexe') {
    let substance;
    let article;
    switch (nom) {
      case 'Alcool': {
        article = `l'`;
        break;
      }
      case 'Drogue': {
        article = `la`;
        break;
      }
      case "Jeu d'Argent": {
        article = `aux`;
        break;
      }
      case 'Sexe': {
        article = `au `;
        break;
      }
    }

    switch (nom) {
      case 'Alcool': {
        substance = 'alcool';
        break;
      }
      case 'Drogue': {
        substance = ' drogue';
        break;
      }
      case "Jeu d'Argent": {
        substance = " jeux d'argent";
        break;
      }
      case 'Sexe': {
        substance = ' sex';
        break;
      }
    }
    return `Vous êtes maintenant addicte à ${article}<span class='texte-secondary'>${substance}</span>`;
  }
}
