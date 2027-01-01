import { Component, inject } from '@angular/core';
import { MortService } from '../services/mortService';
import { Conteneur } from '../conteneur/conteneur';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { Timer } from './timer';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [
    Conteneur,
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    Timer,
    Timer,
    MatIcon,
  ],
  selector: 'app-timer-mort',
  template: ` @let actif = timerActif();
  @let timerEnCours = timer() > 0;
  @let estMort = mort();
  <app-conteneur>
    <mat-card>
      <mat-card-header>
        <mat-card-title> Timer agonie/mort</mat-card-title>
        @if (!timerEnCours) {
          <mat-card-subtitle> Lancer le timer quand vous tombez à 0PV</mat-card-subtitle>
        }
      </mat-card-header>
      <mat-card-content>
        @if (timerEnCours) {
          <app-timer [prefixe]="'0PV depuis : '" [format]="'m_s'" [timer]="timer()"></app-timer>
          @if (estMort) {
            <span class="texte-secondary">Vous êtes mort, prochain arrêt la <b>morgue</b></span>
          }
        }
      </mat-card-content>
      <mat-card-actions>
        <button matButton="filled" (click)="play()" [disabled]="actif">
          <mat-icon svgIcon="timer_play"></mat-icon>
        </button>
        <button matButton="filled" (click)="pause()" [disabled]="!actif">
          <mat-icon svgIcon="timer_pause"></mat-icon>
        </button>
        <button matButton="filled" (click)="reset()" [disabled]="!timerEnCours">
          <mat-icon svgIcon="timer_off"></mat-icon>
        </button>
      </mat-card-actions>
    </mat-card>
  </app-conteneur>`,
  styles: [''],
})
export class TimerMort {
  private readonly mortService = inject(MortService);

  timerActif = this.mortService.timerActif;
  timer = this.mortService.timer;
  mort = this.mortService.mort;

  protected play() {
    this.mortService.play();
  }

  protected pause() {
    this.mortService.pause();
  }

  protected reset() {
    this.mortService.reset();
  }
}
