import { Component, computed, effect, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { FormsModule } from '@angular/forms';
import { Conteneur } from '../conteneur/conteneur';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { SoinsService } from '../services/soinsService';
import { TypePerso } from '../models/personnage/Personnage';
import { TypeSequelle } from '../models/personnage/PersonnageSequelle';
import { SessionService } from '../services/sessionService';
import { Bilan } from './bilan/bilan';

@Component({
  imports: [
    Header,
    Conteneur,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardActions,
    MatRadioGroup,
    MatRadioButton,
    FormsModule,
    MatCheckbox,
    MatButton,
    Bilan,
  ],
  selector: 'app-page-piratage',
  styleUrl: './page-intervention-medicale.scss',
  templateUrl: './page-intervention-medicale.html',
})
export class PageInterventionMedicale {
  private readonly _session = inject(SessionService);
  protected readonly personnage = this._session.personnage;
  protected readonly rangMedecin = computed(
    () =>
      this.personnage()
        ?.classes.filter((c) => c.type === 'MEDECIN')
        .map((c) => c.rang)[0] ?? 0,
  );
  protected readonly rangRoboticien = computed(
    () =>
      this.personnage()
        ?.classes.filter((c) => c.type === 'ROBOTICIEN')
        .map((c) => c.rang)[0] ?? 0,
  );

  private readonly _soinsService = inject(SoinsService);

  protected typePatient = signal<TypePerso | null>(null);
  protected peutFaireChirurgie = computed(
    () =>
      (this.typePatient() == 'HUMAIN' && this.rangMedecin() >= 4) ||
      (this.typePatient() == 'IA' && this.rangRoboticien() >= 4),
  );
  protected readonly consequencesPossibles = computed(() => {
    return this._soinsService.getConsequences(this.typePatient());
  });

  protected typeSoins = signal<'premier_soins' | 'chirurgie'>('premier_soins');
  protected isChirurgie = computed(() => this.typeSoins() === 'chirurgie');
  protected typeChirurgie = signal<'legere' | 'lourde'>('legere');
  protected isChirurgieLegere = computed(() => this.typeChirurgie() === 'legere');

  protected tempsRP = computed(() => {
    if (this.isChirurgie()) {
      return this.isChirurgieLegere() ? '10' : '15';
    }
    return '5';
  });
  protected pvSoigne = computed(() => {
    if (this.isChirurgie()) {
      return this.isChirurgieLegere() ? '2' : '3';
    }
    return '1';
  });
  protected convalescence = computed(() => (this.isChirurgie() ? '5 minutes' : '1 heure'));

  protected sterile = signal<boolean>(false);
  protected morphine = signal<boolean>(false);

  protected sequelles = signal<TypeSequelle[]>([]);

  private init = effect(() => {
    const sequellesActuelles = this._soinsService
      .sequelles()
      .map((s) => s.typeSequelle)
      .filter((s) => s !== null);
    this.sequelles.set(sequellesActuelles);
  });

  protected updateTypeSoins(): void {
    if (this.isChirurgie() && !this.peutFaireChirurgie()) {
      this.typeSoins.set('premier_soins');
    }
  }

  protected getNbConsequences() {
    if (!this.isChirurgie()) {
      return 0;
    }
    let nbConsequence = 1;
    if (!this.sterile()) {
      nbConsequence++;
    }
    if (!this.morphine()) {
      nbConsequence++;
    }
    return nbConsequence;
  }

  protected afficherConsequence() {
    const typePatient = this.typePatient();
    if (typePatient) {
      this._soinsService.afficherConsequence(
        this.getNbConsequences(),
        this.consequencesPossibles(),
      );
    }
  }
}
