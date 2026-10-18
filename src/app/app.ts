import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PersonnageService } from './services/personnageService';
import { getDonneesDeTest } from './donneesDeTest/DonneesDeTests';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: ` <router-outlet /> `,
  imports: [RouterOutlet, MatCardModule, MatButtonModule],
})
export class App implements OnInit {
  private readonly _personnageService = inject(PersonnageService);

  ngOnInit() {
    this._personnageService.synchroniser()
  }

  constructor() {
    const iconRegistry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);

    iconRegistry.addSvgIconResolver((name) =>
      sanitizer.bypassSecurityTrustResourceUrl(`/icons/${name}.svg`),
    );
  }
}
