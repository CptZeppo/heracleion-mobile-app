import { Component } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  imports: [MatProgressBar],
  selector: 'app-conteneur',
  template: `
    <h3>Chargement ...</h3>
    <mat-progress-bar mode="query"></mat-progress-bar>
  `,
  styles: [`:host {
    width: 100%;
    height: 100%;
  }`],
})
export class Loader {}

