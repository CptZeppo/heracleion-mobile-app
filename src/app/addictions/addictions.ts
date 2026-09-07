import { Component, inject } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { AddictionService } from '../services/addictionService';

@Component({
  imports: [MatCard, MatCardContent, ReactiveFormsModule, MatCardHeader, MatCardTitle],
  selector: 'app-addictions',
  styleUrl: './addictions.css',
  templateUrl: './addictions.html',
})
export class Addictions {
  private readonly service = inject(AddictionService);

  readonly addictions = this.service.addictions;

  //ref https://briantree.se/how-to-create-a-session-timer-component-in-angular/


  protected formatTimer(tempsEnMinute: any) {
    const heure = tempsEnMinute / 60;
    const reste = Math.abs(tempsEnMinute % 60);
    return Math.trunc(heure) + 'h' + Math.trunc(reste) + 'm';
  }
}
