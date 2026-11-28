import { Component, computed, inject, input } from '@angular/core';
import { SessionService } from '../services/sessionService';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { NetworkService } from '../services/network-service';
import { DataProvider } from '../services/dataProvider';
import { environment } from '../../environments/environment';

@Component({
  imports: [MatButton, MatIcon],
  selector: 'app-header',
  template: `
    <span>
      @if (!isHome()) {
        <button class="button-inverse" (click)="back()" matButton="filled">
          <mat-icon svgIcon="home"></mat-icon>
        </button>
      }
    </span>
    <h2>{{ titre() }}</h2>
    @if (hasBackend) {
      <span>
        <mat-icon
          (click)="ping()"
          svgIcon="{{ horsLigne() ? 'wifi_off' : 'wifi_on' }}"
          color="primary"
          size="4"
        ></mat-icon>
      </span>
    }
    <span>
      @if (connecte()) {
        <button (click)="deconnexion()" matButton="filled">
          <mat-icon svgIcon="logout"></mat-icon>
        </button>
      }
    </span>
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: row;
        width: 100%;
        justify-content: space-between;
      }
    `,
  ],
})
export class Header {
  private readonly _sessionService = inject(SessionService);
  private readonly _router = inject(Router);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _dataProvider = inject(DataProvider);
  private readonly url = toSignal(this._activatedRoute.url);
  readonly connecte = this._sessionService.estConnecte;
  readonly horsLigne = inject(NetworkService).horsLigne;
  readonly titre = input<string>('');
  readonly isHome = computed(() => {
    const url = this.url();
    return (
      !url ||
      url.length === 0 ||
      url[0].path === '/' ||
      url[0].path === '' ||
      url[0].path === 'accueil'
    );
  });
  readonly hasBackend = !!environment.backendUrl;

  deconnexion() {
    this._sessionService.deconnexion();
  }

  back() {
    this._router.navigate(['/accueil']);
  }

  ping() {
    this._dataProvider.ping();
  }
}
