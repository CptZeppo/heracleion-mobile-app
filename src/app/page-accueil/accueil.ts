import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Conteneur } from '../conteneur/conteneur';
import { MatList, MatListItem } from '@angular/material/list';
import { Router } from '@angular/router';

@Component({
  imports: [Header, Conteneur, MatList, MatListItem],
  selector: 'app-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {
  private readonly _router = inject(Router);

  protected toAddictions() {
    this._router.navigate(['/addictions']);
  }
}
