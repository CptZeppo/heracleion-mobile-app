import { Component, inject } from '@angular/core';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { AddictionService } from '../services/addictionService';
import { ComposentEffetManque } from './effet-manque/composent-effet-manque';
import { Conteneur } from '../conteneur/conteneur';
import { Consommation } from './consommation/consommation';
import { EFFET_DEFAUT, EffetAddiction } from '../models/addiction/EffetAddiction';
import { Header } from '../header/header';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    ReactiveFormsModule,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    ComposentEffetManque,
    Conteneur,
    Consommation,
    Header,
  ],
  selector: 'app-addictions',
  styleUrl: './page-addictions.component.scss',
  templateUrl: './page-addictions.component.html',
})
export class PageAddictions {
  private readonly _service = inject(AddictionService);

  readonly addictions = this._service.addictions;

  protected formatTimer(tempsEnMinute: any) {
    const heure = tempsEnMinute / 60;
    const reste = Math.abs(tempsEnMinute % 60);
    return Math.trunc(heure) + 'h' + Math.trunc(reste) + 'm';
  }

  public getTexteEtat(manque: boolean, active: boolean) {
    if (!active) {
      return "Vous n'avez pas encore cette addiction";
    }
    if (manque) {
      return 'Vous êtes en manque';
    }
    return 'Votre addition est satisfaite';
  }

  public hasEffet(effet: EffetAddiction) {
    return effet !== EFFET_DEFAUT;
  }
}
