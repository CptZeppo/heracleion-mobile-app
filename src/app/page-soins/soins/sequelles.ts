import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Consequence } from '../../models/soins/consequence';

@Component({
  imports: [FormsModule],
  selector: 'app-sequelles',
  template: `
    @let sequelles = consequences();
    @for (sequelle of sequelles; track sequelle.nom) {
      <details>
        <summary>{{ sequelle.nom }}</summary>
        {{ sequelle.description }}
      </details>
    }
  `,
})
export class Sequelles {
  readonly consequences = input.required<Consequence[]>();
}
