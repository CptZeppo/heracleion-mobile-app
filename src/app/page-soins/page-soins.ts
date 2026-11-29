import { Component, computed, inject } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';
import { FormsModule } from '@angular/forms';
import { Soins } from './soins/soins';
import { Convalescence } from './convalescence/convalescence';

@Component({
  imports: [Header, FormsModule, Soins, Convalescence],
  selector: 'app-page-soins',
  styleUrl: './page-soins.scss',
  templateUrl: './page-soins.html',
})
export class PageSoins {
  private readonly _session = inject(SessionService);

  protected readonly personnage = this._session.personnage;
  protected readonly rangMedecin = computed(
    () =>
      this.personnage()
        ?.classes.filter((c) => c.type === 'MEDECIN')
        .map((c) => c.rang)[0] ?? 0,
  );
  protected readonly rangRoboticien = computed(
    () =>
      this.personnage()
        ?.classes.filter((c) => c.type === 'ROBOTICIEN')
        .map((c) => c.rang)[0] ?? 0,
  );

  protected readonly peutSoigner = computed(
    () => this.rangMedecin() >= 2 || this.rangRoboticien() >= 2,
  );
}
