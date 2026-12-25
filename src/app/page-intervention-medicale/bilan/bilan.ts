import { Component, signal } from '@angular/core';
import { Conteneur } from '../../conteneur/conteneur';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatInput } from '@angular/material/input';
import {
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { AllLesions, TypeLesions } from '../../models/soins/lesions';

@Component({
  imports: [
    Conteneur,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatRadioGroup,
    MatRadioButton,
    FormsModule,
    MatCheckbox,
    MatInput,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
  ],
  selector: 'app-bilan',
  template: `
    <app-conteneur>
      <mat-card>
        <mat-card-header>
          <mat-card-title>Bilan du patient</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Neurologie</mat-panel-title>
            </mat-expansion-panel-header>
            <section>
              <label>Ouverture des yeux</label>
              <mat-radio-group>
                <mat-radio-button>Spontanée</mat-radio-button>
                <mat-radio-button>Au bruit</mat-radio-button>
                <mat-radio-button>A la douleur</mat-radio-button>
                <mat-radio-button>Jamais</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Réponse verbale</label>
              <mat-radio-group>
                <mat-radio-button>Orienté</mat-radio-button>
                <mat-radio-button>Confuse</mat-radio-button>
                <mat-radio-button>Innapropriée</mat-radio-button>
                <mat-radio-button>Incompréhensible</mat-radio-button>
                <mat-radio-button>Rien</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Réponse motrice</label>
              <mat-radio-group>
                <mat-radio-button>Obéit</mat-radio-button>
                <mat-radio-button>Orientée</mat-radio-button>
                <mat-radio-button>Évitement</mat-radio-button>
                <mat-radio-button>Flexion à la douleur</mat-radio-button>
                <mat-radio-button>Extension à la douleur</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Pupilles</label>
              <mat-radio-group>
                <mat-radio-button>Symétriques</mat-radio-button>
                <mat-radio-button>Asymétriques</mat-radio-button>
              </mat-radio-group>
              <mat-radio-group>
                <mat-radio-button>Photoréactives</mat-radio-button>
                <mat-radio-button>Non Photoréactives</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Troubles constates</label>
              <mat-checkbox>Paralysie</mat-checkbox>
              <mat-checkbox>Vertiges</mat-checkbox>
              <mat-checkbox>Convulsions</mat-checkbox>
              <mat-checkbox>Trouble de la vue</mat-checkbox>
              <mat-checkbox>Céphalées</mat-checkbox>
              <mat-checkbox>Tremblements</mat-checkbox>
              <mat-checkbox>Nausées</mat-checkbox>
              <mat-checkbox>Vomissements</mat-checkbox>
            </section>
          </mat-expansion-panel>

          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Cardio</mat-panel-title>
            </mat-expansion-panel-header>
            <section>
              <mat-checkbox>Arrêt circulatoire</mat-checkbox>
            </section>
            <section>
              <label>Freq. cardiaque (Puls°/min)</label>
              <input matInput type="number" />
            </section>
            <section>
              <label>Qualité</label>
              <mat-radio-group>
                <mat-radio-button>Régulier</mat-radio-button>
                <mat-radio-button>Irrégulier</mat-radio-button>
              </mat-radio-group>
              <mat-radio-group>
                <mat-radio-button>Bien frappé</mat-radio-button>
                <mat-radio-button>Filant</mat-radio-button>
              </mat-radio-group>
            </section>
            <section>
              <label>Tension (MMHG)</label>
              <input matInput type="number" />
            </section>
            <section>
              <mat-checkbox>Pâleur</mat-checkbox>
              <mat-checkbox>Sueur</mat-checkbox>
              <mat-checkbox>Marbrures</mat-checkbox>
            </section>
            <section>
              <label>Température (°C)</label>
              <input matInput type="number" />
            </section>
          </mat-expansion-panel>

          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Respiratoire</mat-panel-title>
            </mat-expansion-panel-header>
            <section>
              <mat-checkbox>Arrêt Respiratoire</mat-checkbox>
            </section>
            <section>
              <label>Freq. Respiratoire (mvt/min</label>
              <input matInput type="number" />
            </section>
            <section>
              <label>Qualité</label>
              <mat-checkbox>Ample</mat-checkbox>
              <mat-checkbox>Régulier</mat-checkbox>
              <mat-checkbox>Irrégulier</mat-checkbox>
              <mat-checkbox>Exagérée</mat-checkbox>
              <mat-checkbox>Symétrique</mat-checkbox>
              <mat-checkbox>Difficile</mat-checkbox>
            </section>
            <section>
              <label>Saturation O2 (%)</label>
              <input matInput type="number" />
            </section>
            <section>
              <label>Bruits respiratoires</label>
              <mat-checkbox>Rales</mat-checkbox>
              <mat-checkbox>Encombrement</mat-checkbox>
              <mat-checkbox>Sifflement</mat-checkbox>
            </section>
          </mat-expansion-panel>
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>Lésions</mat-panel-title>
            </mat-expansion-panel-header>
            <section>
              @for (lesion of AllLesions; track lesion) {
                <mat-checkbox (change)="updateLesions($event.checked, lesion)"
                  >{{ lesion }}
                </mat-checkbox>
              }
            </section>
            @let lesions = lesionsSelectionnees();
            @for (lesion of lesions; track lesion) {
              <section>
                <label>{{ lesion }}</label>
                <mat-checkbox>Motricité</mat-checkbox>
                <mat-checkbox>Sensibilité</mat-checkbox>
                <mat-checkbox>Déformation</mat-checkbox>
                <mat-checkbox>Brulure</mat-checkbox>
                <mat-checkbox>Fracture</mat-checkbox>
                <mat-checkbox>Fracture Ouverte</mat-checkbox>
                <mat-checkbox>Plaie</mat-checkbox>
                <mat-checkbox>Hémorragie</mat-checkbox>
                <mat-checkbox>Douleur</mat-checkbox>
                <mat-checkbox>Éraflures</mat-checkbox>
                <mat-checkbox>Rougeurs</mat-checkbox>
                <mat-checkbox>Eruption cutanée</mat-checkbox>
                <mat-checkbox>Gonflement</mat-checkbox>
              </section>
            }
          </mat-expansion-panel>
        </mat-card-content>
      </mat-card>
    </app-conteneur>
  `,
  styles: [
    `
      label {
        color: var(--mat-sys-tertiary);
      }
    `,
  ],
})
export class Bilan {
  protected lesionsSelectionnees = signal<TypeLesions[]>([]);

  protected updateLesions(ajout: boolean, lesion: TypeLesions) {
    const lesions = this.lesionsSelectionnees();
    if (ajout) {
      this.lesionsSelectionnees.set([...lesions, lesion]);
      return;
    }
    this.lesionsSelectionnees.set([...lesions.filter((s) => s !== lesion)]);
  }

  protected readonly AllLesions = AllLesions;
}
