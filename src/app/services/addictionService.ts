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
import { getArticleAddiction, getNomAddiction, plus12heures } from '../util';
import { ResumePersonnageDto } from '../resume-perso/ResumePersonnageDto';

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
    return perso.addictions.map((a) => this.creerAddiction(a));
  });
  public readonly hasManque = computed(() => this.addictions().filter((addiction) => addiction.manque()).length > 0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this._horlogeMinute));
  }

  private updateTimers() {
    this.addictions().forEach((a) => {
      if (a.active) {
        a.timer.update((v) => v - 1);
      }
    });
  }

  private creerAddiction(persoAddiction: PersonnageAddiction) {
    const etats = this.getEtats(persoAddiction.type);
    const tempsTimer = this.calculerTimerManque(persoAddiction.dernierePrise);
    const signalTime = signal<number>(tempsTimer);
    const signalDose = signal<number>(persoAddiction.doses);
    const signalManque = computed(() => this.getEtatManque(signalTime()));

    return {
      nom: getNomAddiction(persoAddiction.type),
      type: persoAddiction.type,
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
      case 'ALCOOL':
      case 'DROGUE': {
        return EFFETS_DROGUES_ALCOOLS;
      }
      case 'JEUX_ARGENT': {
        return EFFETS_JEUX_ARGENT;
      }
      case 'SEXE': {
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
    const momentManque = plus12heures(momentPrise);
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

    if (perso.type === 'IA' && addiction.type === 'DROGUE') {
      this._dialog.open(DialogConfirmation, {
        data: { corps: "Cela n'a aucun effet" },
      });
      return;
    }

    const newPersoAddiction: PersonnageAddiction = {
      type: addiction.type,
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

    perso.addictions = perso.addictions.map((a) => {
      if (a.type === newPersoAddiction.type) {
        return newPersoAddiction;
      }
      return a;
    });

    this._sessionService.update(perso);
    if (nouvelleAddiction) {
      this._dialog.open(DialogConfirmation, {
        data: { corps: this.getTexteNouvelleAddiction(addiction.type), annuler: 'Annuler' },
      });
    }
  }

  private getTexteNouvelleAddiction(nom: TypeAddiction) {
    const article = getArticleAddiction(nom);
    const substance = getNomAddiction(nom);
    return `Vous êtes maintenant addicte à ${article}<span class='texte-secondary'>${substance}</span>`;
  }

  public getResumePerso() {
    const perso = this.personnage();
    if (perso == null) {
      return null;
    }
    return {
      nom: perso.nom,
      type: perso.type,
      famille: perso.famille,
      resumeAddictions: this.mapToResumeAdiction(),
    } satisfies ResumePersonnageDto as ResumePersonnageDto;
  }

  protected mapToResumeAdiction() {
    const addiction = this.addictions();
    const addictionsActives = this.addictions().filter(a => a.active);
    if(!addictionsActives.length) {
      return null;
    }
    return {
      nbAddictions: addictionsActives.length,
      nbManques: addiction.filter((a) => a.manque()).length,
      malusPv: addiction.map((addiction) => addiction.effet().pv).reduce((a, b) => a + b),
      agonie: addiction.filter((addiction) => addiction.effet().agonie).length > 0,
    };
  }
}
