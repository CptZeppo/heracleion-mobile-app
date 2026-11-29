import { Component, computed, inject, input, signal } from '@angular/core';
import { Conteneur } from '../../conteneur/conteneur';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';
import { TypePerso } from '../../models/personnage/Personnage';
import { MatButton } from '@angular/material/button';
import { Consequence, CONSEQUENCES_HUMAIN, CONSEQUENCES_IA } from '../../models/soins/consequence';
import { MatDialog } from '@angular/material/dialog';
import { DialogConfirmation } from '../../dialog-confirmation/dialog-confirmation';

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
          <mat-card-title>Effectuer un soins</mat-card-title>
        </mat-card-header>
        <mat-card-content>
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
            <label>Type de chirurgie : </label>
            <mat-radio-group [(ngModel)]="typeChirurgie">
              <mat-radio-button value="legere">légère</mat-radio-button>
              <mat-radio-button value="lourde">lourde</mat-radio-button>
            </mat-radio-group>
            <section class="example-section">
              <mat-checkbox [(ngModel)]="sterile">zone stérile</mat-checkbox>
            </section>
            <section class="example-section">
              <mat-checkbox [(ngModel)]="morphine">dose de morphine</mat-checkbox>
            </section>
          }
        </mat-card-content>
        <mat-card-actions>
          RP de {{ tempsRP() }} minutes pour rendre {{ pvSoigne() }} PV après une convalescence de
          {{ convalescence() }}. <br />
          <button (click)="afficherConsequence()" matButton="filled">Pratiquer le soins</button>
        </mat-card-actions>
      </mat-card>
    </app-conteneur>
  `,
  styles: [``],
})
export class Soins {
  private readonly _dialog = inject(MatDialog);

  readonly rangMedecin = input.required<number>();
  readonly rangRoboticien = input.required<number>();
  protected typePatient = signal<TypePerso | null>(null);

  protected peutFaireChirurgie = computed(
    () =>
      (this.typePatient() == 'HUMAIN' && this.rangMedecin() >= 4) ||
      (this.typePatient() == 'IA' && this.rangRoboticien() >= 4),
  );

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
    const result = this.getListeConsequences(this.getNbConsequences(), (this.typePatient() === 'HUMAIN' ? [...CONSEQUENCES_HUMAIN] : [...CONSEQUENCES_IA]));
    const html = result
      .map((c) => '<b>' + c.nom + ':</b> <br/> ' + c.description)
      .join('<br/><br/>');
    this._dialog.open(DialogConfirmation, {
      data: { titre: 'Conséquences pour le patient', corps: html },
    });
    return result;
  }

  private getListeConsequences(nbConsequence: number, consequences: Consequence[]) {
    let result: Consequence[] = [];
    for (let i = 0; i < nbConsequence; i++) {
      const ind = Math.floor(Math.random() * consequences.length);
      const spliceResult = consequences.splice(ind, 1);
      if(spliceResult[0].nom === 'Mort') {
        return spliceResult;
      }
      result = [...result, ...spliceResult];
    }
    return result;
  }
}
