import { Component, inject } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { AddictionService } from '../services/addictionService';
import { EtatManque } from '../models/EtatManque';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    ReactiveFormsModule,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
  ],
  selector: 'app-addictions',
  styleUrl: './addictions.scss',
  templateUrl: './addictions.html',
})
export class Addictions {
  private readonly service = inject(AddictionService);

  readonly addictions = this.service.addictions;

  //ref https://briantree.se/how-to-create-a-session-timer-component-in-angular/

  protected formatTimer(tempsEnMinute: any) {
    const heure = tempsEnMinute / 60;
    const reste = Math.abs(tempsEnMinute % 60);
    return Math.trunc(heure) + 'h' + Math.trunc(reste) + 'm';
  }

  public getTexteEtat(etat: EtatManque) {
    const base = 'Vous êtes en manque ';
    switch (etat) {
      case EtatManque.Satisfait:
        return 'Votre addition est satisfaite pour le moment';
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
