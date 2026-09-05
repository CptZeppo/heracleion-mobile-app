import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PersonnageService } from './services/personnageService';

@Component({
  selector: 'app-root',
  template: `
    <h1>Connexion</h1>
  `,
  imports: [RouterOutlet]
})
export class App implements OnInit {
  private readonly personnageService = inject(PersonnageService);

  ngOnInit() {
    this.personnageService.sauvegardeDonneesDeTest(); //TODO a retirer le jour quand aura un back
  }

}
