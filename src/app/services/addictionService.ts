import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { SessionService } from './sessionService';
import { Addiction, TypeAddiction } from '../models/addiction/Addiction';
import { EFFET_DEFAUT, EffetAddiction } from '../models/addiction/EffetAddiction';
import { environment } from '../../environments/environment';
import {
  EFFETS_DROGUES_ALCOOLS,
  EFFETS_JEUX_ARGENT,
  EFFETS_PASSES,
  EtatsAddiction,
} from '../models/addiction/EtatsAddiction';
import { MatDialog } from '@angular/material/dialog';
import { DialogConfirmation } from '../dialog-confirmation/dialog-confirmation';
import { PersonnageAddiction } from '../models/personnage/PersonnageAddiction';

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
      this.creerAddiction('Alcool', perso.alcool),
      this.creerAddiction('Drogue', perso.drogue),
      this.creerAddiction("Jeu d'Argent", perso.jeuArgent),
      this.creerAddiction('Sexe', perso.sexe),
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

  private creerAddiction(nom: TypeAddiction, persoAddiction: PersonnageAddiction) {
    const etats = this.getEtats(nom);
    const tempsTimer = this.calculerTimerManque(persoAddiction.dernierePrise);
    const signalTime = signal<number>(tempsTimer);
    const signalDose = signal<number>(persoAddiction.doses);
    const signalManque = computed(() => this.getEtatManque(signalTime()));

    return {
      nom: nom,
      active: persoAddiction.active,
      momentDernierePrise: persoAddiction.dernierePrise,
      timer: signalTime,
      manque: signalManque,
      effet: computed(() =>
        this.getEffet(etats, signalManque(), signalDose(), persoAddiction.nbManquePrecedent),
      ),
      doses: signalDose,
      nbManquePrecedent: persoAddiction.nbManquePrecedent,
    } satisfies Addiction;
  }

  private getEtats(nom: TypeAddiction): EtatsAddiction {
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

  private getEffet(
    etats: EtatsAddiction,
    manque: boolean,
    doses: number,
    nbManquePrecedent: number,
  ): EffetAddiction {
    if (manque) {
      const effetManque = etats.absenceDose;
      return {
        ...effetManque,
        texteMecanique: nbManquePrecedent === 0 ? '' : effetManque.texteMecanique,
      };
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

    if (perso.type === 'IA' && addiction.nom === 'Drogue') {
      this._dialog.open(DialogConfirmation, {
        data: { corps: "Cela n'a aucun effet" },
      });
      return;
    }

    const newPersoAddiction: PersonnageAddiction = {
      active: addiction.active,
      dernierePrise: new Date(),
      doses: addiction.doses(),
      nbManquePrecedent: addiction.nbManquePrecedent,
    };

    if (addiction.manque()) {
      newPersoAddiction.nbManquePrecedent++;
    }

    const tempsDepuisPrise = this.calculerDifferenceAvecMaintenant(addiction.momentDernierePrise);
    if (tempsDepuisPrise >= 12 * 60) {
      newPersoAddiction.doses = 0;
    }

    newPersoAddiction.doses = newPersoAddiction.doses + 1;
    const nouvelleAddiction = !addiction.active && newPersoAddiction.doses >= 2;
    if (nouvelleAddiction) {
      newPersoAddiction.active = true;
    }

    switch (addiction.nom) {
      case 'Alcool': {
        perso.alcool = newPersoAddiction;
        break;
      }
      case 'Drogue': {
        perso.drogue = newPersoAddiction;
        break;
      }
      case "Jeu d'Argent": {
        perso.jeuArgent = newPersoAddiction;
        break;
      }
      case 'Sexe': {
        perso.sexe = newPersoAddiction;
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

  private getTexteNouvelleAddiction(nom: TypeAddiction) {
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
