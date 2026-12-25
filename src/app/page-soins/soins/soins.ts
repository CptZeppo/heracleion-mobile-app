import { Component, computed, effect, inject, input, signal } from '@angular/core';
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
import { TypeSequelle } from '../../models/personnage/PersonnageSequelle';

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
          <mat-card-title>Recevoir un soins</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <section>
            <label>Type de soin : </label>
            <mat-radio-group [(ngModel)]="typeSoins">
              <mat-radio-button value="premier_soins">premiers soins</mat-radio-button>
              <mat-radio-button value="chirurgie">chirurgie</mat-radio-button>
            </mat-radio-group>
          </section>
          @let chir = isChirurgie();
          @if (chir) {
            <section>
              <label>Type de chirurgie : </label>
              <mat-radio-group [(ngModel)]="typeChirurgie">
                <mat-radio-button value="legere">légère</mat-radio-button>
                <mat-radio-button value="lourde">lourde</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Séquelles : </label>
              @for (consequence of sequellesPossibles(); track consequence.typeSequelle) {
                <mat-checkbox (change)="updateSequelle($event.checked, consequence.typeSequelle)"
                  >{{ consequence.nom }}
                </mat-checkbox>
              }
            </section>
          }
        </mat-card-content>
        <mat-card-actions class="texte-secondary">
          <button (click)="newConvalescence()" matButton="filled">Recevoir le soin</button>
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
  readonly typePerso = input<TypePerso | null>(null);

  protected readonly sequellesPossibles = computed(() =>
    this._soinsService.getConsequences(this.typePerso()).filter((c) => c.typeSequelle !== null),
  );

  protected typeSoins = signal<'premier_soins' | 'chirurgie'>('premier_soins');
  protected isChirurgie = computed(() => this.typeSoins() === 'chirurgie');
  protected typeChirurgie = signal<'légère' | 'lourde'>('légère');

  protected sequelles = signal<TypeSequelle[]>([]);

  private init = effect(() => {
    const sequellesActuelles = this._soinsService
      .sequelles()
      .map((s) => s.typeSequelle)
      .filter((s) => s !== null);
    this.sequelles.set(sequellesActuelles);
  });

  protected updateSequelle(ajout: boolean, typeSequelle: TypeSequelle | null) {
    if (typeSequelle == null) {
      return;
    }
    const sequelles = this.sequelles();
    if (ajout) {
      this.sequelles.set([...sequelles, typeSequelle]);
      return;
    }
    this.sequelles.set([...sequelles.filter((s) => s !== typeSequelle)]);
  }

  protected newConvalescence() {
    this._soinsService.newConvalescence(this.sequelles(), this.isChirurgie());
  }
}
