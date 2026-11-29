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
        <button class="button-inverse" (click)="home()" matButton="filled">
          <mat-icon svgIcon="home"></mat-icon>
        </button>
      } @else {
        <button class="button-invisible" (click)="param()"></button>
      }
    </span>
    <div class="titre-et-icon">
      <h4>{{ titre() }}</h4>
      @if (hasBackend) {
        <mat-icon
          (click)="ping()"
          svgIcon="{{ horsLigne() ? 'wifi_off' : 'wifi_on' }}"
          class="icon  {{ horsLigne() ? 'texte-secondary' : '' }}"
        ></mat-icon>
      }
    </div>
    <span>
      @if (connecte()) {
        <button (click)="deconnexion()" matButton="filled">
          <mat-icon svgIcon="logout"></mat-icon>
        </button>
      } @else {
        <button class="button-invisible" (click)="param()"></button>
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
      .titre-et-icon {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
      .icon {
        height: 12px;
        width: 12px;
        align-content: center;
        margin-left: 4px;
        padding-bottom: 4px;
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
  readonly titre = input.required<string>();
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
  private nbClick = 0;
  private finClick: null | number = null;

  deconnexion() {
    this._sessionService.deconnexion();
  }

  home() {
    this._router.navigate(['/accueil']);
  }

  ping() {
    this._dataProvider.ping();
  }

  param() {
    if (!this.finClick || this.finClick < new Date().getTime()) {
      this.finClick = new Date().getTime() + 10000;
      this.nbClick = 0;
    }
    this.nbClick++;
    if (this.nbClick >= 10) {
      this.nbClick = 0;
      console.log('params');
    }
  }
}
