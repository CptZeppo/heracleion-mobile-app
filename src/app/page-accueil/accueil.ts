import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Conteneur } from '../conteneur/conteneur';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatList, MatListItem } from '@angular/material/list';

@Component({
  imports: [Header, Conteneur, MatButton, MatList, MatListItem],
  selector: 'app-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {
  private readonly _router = inject(Router);

  toAddictions() {
    this._router.navigate(['/addictions']);
  }
}
