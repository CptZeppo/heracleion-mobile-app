import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-root',
  template: `
    <h1>Connexion</h1>
  `,
  imports: [RouterOutlet, MatCardModule, MatButtonModule],
})
export class App {



}
