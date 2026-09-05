import { Component, signal, inject, OnInit  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { Connexion } from './connexion/connexion';
import { PersonnageService } from './services/personnageService';

@Component({
  selector: 'app-root',
  template: `
    <app-connexion/>
  `,
  imports: [RouterOutlet, MatCardModule, MatButtonModule, Connexion],
})
export class App implements OnInit {
  private readonly personnageService = inject(PersonnageService);

  ngOnInit() {
    this.personnageService.sauvegardeDonneesDeTest(); //TODO a retirer le jour quand aura un back
  }

}
