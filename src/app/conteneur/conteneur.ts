import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-conteneur',
  template: ` <div class="cyber-conteneur">
    <ng-content></ng-content>
  </div>`,
  styles: [':host {display: block;}'],
})
export class Conteneur {}
