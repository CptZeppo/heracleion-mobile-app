import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PersonnageService } from './services/personnageService';
import { SessionService } from './services/sessionService';
import { getDonneesDeTest } from './donneesDeTest/DonneesDeTests';

@Component({
  selector: 'app-root',
  template: ` <router-outlet /> `,
  imports: [RouterOutlet, MatCardModule, MatButtonModule],
})
export class App implements OnInit {
  private readonly personnageService = inject(PersonnageService);

  private readonly sessionService = inject(SessionService);

  ngOnInit() {
    this.personnageService.synchroniser(getDonneesDeTest()); //TODO a retirer le jour quand aura un back
    this.sessionService.connexion('idHumain1').subscribe();
  }
}
