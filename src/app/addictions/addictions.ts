import { Component, computed, inject, signal } from '@angular/core';
import { SessionService } from '../services/sessionService';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { Addiction } from '../models/Addiction';
import { DatePipe } from '@angular/common';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    MatCardSubtitle,
    ReactiveFormsModule,
    MatCardHeader,
    MatCardTitle,
    DatePipe,
  ],
  selector: 'app-addictions',
  styleUrl: './addictions.css',
  templateUrl: './addictions.html',
})
export class Addictions {
  private readonly sessionService = inject(SessionService);
  private readonly horloge = setInterval(() => this.updateTimers(), 30000);

  readonly personnage = this.sessionService.personnage;
  readonly addictions = computed(() => {
    const perso = this.personnage();
    if (!perso) {
      return [];
    }
    return [
      this.creerAddiction('Alcool', perso.momentManqueAlcool),
      this.creerAddiction('Drogue', perso.momentManqueDrogue),
      this.creerAddiction("Jeu d'Argent", perso.momentManqueJeuArgent),
      this.creerAddiction('Sexe', perso.momentManqueSexe),
    ];
  });

  constructor() {}

  private updateTimers() {}

  private creerAddiction(nom: string, momentManque: Date | null) {
    const tempsTimer = this.calculerDifferenceAvecMaintenant(momentManque);
    return {
      nom: nom,
      active: !!momentManque,
      momentDeManque: momentManque,
      timer: signal<Date>(tempsTimer),
    } satisfies Addiction;
  }
  private calculerDifferenceAvecMaintenant(momentManque: Date | null): Date {
    if (!momentManque) {
      return new Date(0);
    }
    const diff = new Date().getTime() - momentManque.getTime();
    return new Date(diff);
  }
}
