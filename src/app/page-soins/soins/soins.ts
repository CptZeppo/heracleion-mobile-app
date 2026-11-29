import { Component, computed, inject, input, signal } from '@angular/core';
import { Conteneur } from '../../conteneur/conteneur';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';
import { TypePerso } from '../../models/personnage/Personnage';
import { MatButton } from '@angular/material/button';
import { SoinsService } from '../../services/soinsService';
import { CONSEQUENCES_HUMAIN, CONSEQUENCES_IA } from '../../models/soins/consequence';

@Component({
  imports: [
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
  ],
  selector: 'app-soins',
  template: `
    <app-conteneur>
      <mat-card>
        <mat-card-header>
          <mat-card-title>{{ recevoirSoins() ? 'Recevoir' : 'Pratiquer' }} un soins</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @let recevoir = recevoirSoins();
          @if (!recevoir) {
            <section>
              <label>Type de patient : </label>
              <mat-radio-group [(ngModel)]="typePatient">
                <mat-radio-button value="HUMAIN" [disabled]="rangMedecin() < 2">
                  Humain
                </mat-radio-button>
                <mat-radio-button value="IA" [disabled]="rangRoboticien() < 2">
                  I.A
                </mat-radio-button>
              </mat-radio-group>
            </section>
          }
          <section>
            <label>Type de soins : </label>
            <mat-radio-group [(ngModel)]="typeSoins">
              <mat-radio-button value="premier_soins">premiers soins</mat-radio-button>
              <mat-radio-button value="chirurgie" [disabled]="!peutFaireChirurgie()"
                >chirurgies
              </mat-radio-button>
            </mat-radio-group>
          </section>
          @if (isChirurgie()) {
            <section>
              <label>Type de chirurgie : </label>
              <mat-radio-group [(ngModel)]="typeChirurgie">
                <mat-radio-button value="legere">légère</mat-radio-button>
                <mat-radio-button value="lourde">lourde</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              @if (recevoir) {
                <label>Consequences : </label>
                @for (consequence of consequences(); track consequence.nom) {
                  <mat-checkbox>{{ consequence.nom }}</mat-checkbox>
                }
              } @else {
                <mat-checkbox [(ngModel)]="sterile">zone stérile</mat-checkbox>
                <mat-checkbox [(ngModel)]="morphine">dose de morphine</mat-checkbox>
              }
            </section>
          }
        </mat-card-content>
        <mat-card-actions class="texte-secondary">
          RP de {{ tempsRP() }} minutes pour rendre {{ pvSoigne() }} PV après une convalescence de
          {{ convalescence() }}. <br />
          <button (click)="afficherConsequence()" matButton="filled">Pratiquer le soins</button>
        </mat-card-actions>
      </mat-card>
    </app-conteneur>
  `,
  styles: [
    `
      mat-card-actions {
        display: flex;
        flex-direction: column;
      }
      section {
        display: flex;
        flex-direction: column;
      }
    `,
  ],
})
export class Soins {
  private readonly _soinsService = inject(SoinsService);
  readonly rangMedecin = input.required<number>();
  readonly rangRoboticien = input.required<number>();
  readonly typePerso = input<TypePerso | null>(null);
  readonly recevoirSoins = input.required<boolean>();

  protected typePatient = signal<TypePerso | null>(null);
  protected peutFaireChirurgie = computed(
    () =>
      this.recevoirSoins() ||
      (this.typePatient() == 'HUMAIN' && this.rangMedecin() >= 4) ||
      (this.typePatient() == 'IA' && this.rangRoboticien() >= 4),
  );
  protected readonly consequences = computed(() => {
    if (this.recevoirSoins()) {
      return this.typePerso() === 'HUMAIN' ? CONSEQUENCES_HUMAIN : CONSEQUENCES_IA;
    }
    return this.typePatient() === 'HUMAIN' ? CONSEQUENCES_HUMAIN : CONSEQUENCES_IA;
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
      this._soinsService.afficherConsequence(this.getNbConsequences(), this.consequences());
    }
  }
}
