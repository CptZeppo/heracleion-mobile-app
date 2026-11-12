import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Conteneur } from '../conteneur/conteneur';
import { SessionService } from '../services/sessionService';
import { Classe } from './classe/classe';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';

@Component({
  imports: [
    Header,
    Conteneur,
    Classe,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
  ],
  selector: 'app-accueil',
  styleUrl: './page-personnage.scss',
  templateUrl: './page-personnage.html',
})
export class PagePersonnage {
  private readonly _session = inject(SessionService);

  protected readonly personnage = this._session.personnage;
}
