import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';

@Component({
  imports: [Header],
  selector: 'app-accueil',
  styleUrl: './page-argent.scss',
  templateUrl: './page-argent.html',
})
export class PageArgent {
  private readonly _session = inject(SessionService);

  protected readonly personnage = this._session.personnage;
}
