import { Component, input } from '@angular/core';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { Conteneur } from '../conteneur/conteneur';
import { Personnage } from '../models/personnage/Personnage';

@Component({
  imports: [
    Conteneur,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    Conteneur,
    MatCardSubtitle,
  ],
  selector: 'app-resume-perso',
  template: `
    @let perso = personnage();
    @if (perso) {
      <app-conteneur>
        <mat-card>
          <mat-card-header>
            <mat-card-title>
              {{ perso.famille }}
            </mat-card-title>
            <mat-card-subtitle>{{ perso.type }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            @if (avecEffets()) {}
          </mat-card-content>
        </mat-card>
      </app-conteneur>
    }
  `,
  styles: [``],
})
export class ResumePerso {
  readonly personnage = input<Personnage | null>(null);
  readonly avecEffets = input<boolean>(false);
}
