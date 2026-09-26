import { Component, inject } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { AddictionService } from '../services/addictionService';
import { EtatManque } from '../models/EtatManque';
import { ComposentEffetManque } from './effet-manque/composent-effet-manque';
import { Conteneur } from '../conteneur/conteneur';
import { Consommation } from './consommation/consommation';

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

  public getTexteEtat(etat: EtatManque) {
    const base = 'Vous êtes en manque ';
    switch (etat) {
      case EtatManque.Satisfait:
        return 'Votre addition est satisfaite';
      case EtatManque.Leger:
        return base + 'léger';
      case EtatManque.Serieux:
        return base + 'sérieux';
      case EtatManque.Severe:
        return base + 'sévère';
      case EtatManque.Drastique:
        return base + 'drastique';
      case EtatManque.Letal:
        return base + 'létal';
      case EtatManque.Aucun:
        return "Vous n'avez pas encore cette addiction";
    }
  }

  protected readonly EtatManque = EtatManque;
}
