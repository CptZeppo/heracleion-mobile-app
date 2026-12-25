import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';
import { FormsModule } from '@angular/forms';
import { Soins } from './soins/soins';
import { Conteneur } from '../conteneur/conteneur';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { SoinsService } from '../services/soinsService';
import { Sequelles } from './soins/sequelles';

@Component({
  imports: [
    Header,
    FormsModule,
    Soins,
    Conteneur,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardSubtitle,
    Sequelles,
  ],
  selector: 'app-page-soins',
  styleUrl: './page-soins.scss',
  templateUrl: './page-soins.html',
})
export class PageSoins {
  private readonly _session = inject(SessionService);
  private readonly _soinsService = inject(SoinsService);
  protected readonly personnage = this._session.personnage;
  protected readonly sequelles = this._soinsService.sequelles;
  protected readonly convalescence = this._soinsService.convalescence;
}
