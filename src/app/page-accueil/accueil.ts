import { Component, computed, inject } from '@angular/core';
import { Header } from '../header/header';
import { Conteneur } from '../conteneur/conteneur';
import { MatList, MatListItem } from '@angular/material/list';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { ResumePerso } from '../resume-perso/resumePerso';
import { SessionService } from '../services/sessionService';
import { MatIcon } from '@angular/material/icon';
import { ModificateursService } from '../services/modificateursService';

@Component({
  imports: [Header, Conteneur, MatList, MatListItem, MatButton, ResumePerso, MatIcon],
  selector: 'app-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {
  private readonly _router = inject(Router);
  private readonly _modificateursService = inject(ModificateursService);
  readonly personnage = inject(SessionService).personnage;
  readonly hasManque = this._modificateursService.hasManque;
  readonly modificateurs = this._modificateursService.modificateurs;

  protected readonly isHacker = computed(() => {
    return !!this.personnage()?.classes.find((c) => c.type === 'HACKER');
  });

  protected toAddictions() {
    this._router.navigate(['/addictions']);
  }

  protected toPersonnage() {
    this._router.navigate(['/personnage']);
  }

  protected toArgent() {
    this._router.navigate(['/argent']);
  }
  protected toSoins() {
    this._router.navigate(['/soins']);
  }

  protected toPiratage() {
    this._router.navigate(['/piratage']);
  }
}
