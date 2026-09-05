import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { Connexion } from './connexion/connexion';

@Component({
  selector: 'app-root',
  template: `
    <app-connexion/>
  `,
  imports: [RouterOutlet, MatCardModule, MatButtonModule, Connexion],
})
export class App {}
