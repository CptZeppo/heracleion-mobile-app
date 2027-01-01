import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PersonnageService } from './services/personnageService';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { SessionService } from './services/sessionService';
import { NotificationService } from './services/notificationService';
import { environment } from '../environments/environment';
import { LoaderService } from './services/loaderService';
import { version } from '../../package.json';

@Component({
  selector: 'app-root',
  template: ` <router-outlet />
    <span>v.{{ version }}</span>`,
  imports: [RouterOutlet, MatCardModule, MatButtonModule],
})
export class App {
  private readonly _personnageService = inject(PersonnageService);

  constructor() {
    console.warn('prod : ', environment.prod);
    const loader = inject(LoaderService);
    loader.startLoading();
    if (!environment.prod) {
      this._personnageService.clearCache();
    }
    this._personnageService.synchroniser().subscribe();

    const iconRegistry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    inject(NotificationService).init();
    inject(SessionService).init();

    iconRegistry.addSvgIconResolver((name) =>
      sanitizer.bypassSecurityTrustResourceUrl(`${environment.baseHref}/icons/${name}.svg`),
    );
    loader.stopLoading();
    const diffEnHeure = 11.99;
    const nbDemiJourne = ~~(diffEnHeure / 12);
    console.log('diffEnHeure', diffEnHeure, 'nbDemiJourne', -nbDemiJourne);
  }

  protected readonly version = version;
}
