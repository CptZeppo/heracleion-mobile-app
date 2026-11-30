import { Component, input } from '@angular/core';
import { PersonnageClasse } from '../../models/personnage/PersonnageClasse';
import { Conteneur } from '../../conteneur/conteneur';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  imports: [Conteneur, MatCard, MatCardContent, MatCardHeader, MatCardTitle],
  selector: 'app-classe',
  template: `
    @let c = classe();
    <app-conteneur>
      <mat-card>
        <mat-card-header>
          <mat-card-title> {{ getTitre(c) }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @for (comp of c.competences; track comp.nom) {
            <details>
              <summary>{{ comp.nom }}</summary>
              {{ comp.effet }}
            </details>
          }
        </mat-card-content>
      </mat-card>
    </app-conteneur>
  `,
  styles: [``],
})
export class Classe {
  readonly classe = input.required<PersonnageClasse>();

  protected getTitre(c: PersonnageClasse) {
    console.log(c);
    if(c.archetype == "FAMILLE") {
      return c.type
    }
    return `${c.type} rang ${c.rang }`
  }
}
