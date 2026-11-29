import { Component } from '@angular/core';
import { Conteneur } from '../../conteneur/conteneur';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';

@Component({
  imports: [Conteneur, MatCard, MatCardContent, MatCardHeader, MatCardTitle, MatCardActions],
  selector: 'app-convalescence',
  template: `
    <app-conteneur>
      <mat-card>
        <mat-card-header>
          <mat-card-title></mat-card-title>
        </mat-card-header>
        <mat-card-content></mat-card-content>
        <mat-card-actions></mat-card-actions>
      </mat-card>
    </app-conteneur>
  `,
  styles: [``],
})
export class Convalescence {


}
