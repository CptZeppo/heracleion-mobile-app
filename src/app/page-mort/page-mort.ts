import { Component, effect, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Conteneur } from '../conteneur/conteneur';
import { Header } from '../header/header';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { MortService } from '../services/mortService';
import { TimerMort } from '../timer/timer-mort';

@Component({
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    Conteneur,
    Header,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardActions,
    MatCheckbox,
    FormsModule,
    TimerMort,
  ],
  selector: 'app-page-mort',
  styleUrl: './page-mort.scss',
  templateUrl: './page-mort.html',
})
export class PageMort {
  private readonly mortService = inject(MortService);
  contamine = this.mortService.contamine;
  mort = this.mortService.mort;
  saleMort = this.mortService.saleMort;

  private contamination = effect(() => this.contamine.set(this.saleMort()));
}
