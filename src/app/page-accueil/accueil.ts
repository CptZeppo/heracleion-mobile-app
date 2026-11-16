import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Conteneur } from '../conteneur/conteneur';
import { MatList, MatListItem } from '@angular/material/list';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { NetworkService } from '../services/network-service';

@Component({
  imports: [Header, Conteneur, MatList, MatListItem, MatButton],
  selector: 'app-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {
  private readonly _router = inject(Router);
  readonly horsLigne = inject(NetworkService).horsLigne;

  protected toAddictions() {
    this._router.navigate(['/addictions']);
  }

  protected toPersonnage() {
    this._router.navigate(['/personnage']);
  }

  protected toArgent() {
    this._router.navigate(['/argent']);
  }
}
