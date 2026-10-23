import { Component, computed, inject, input } from '@angular/core';
import { SessionService } from '../services/sessionService';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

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
  private readonly url = toSignal(this._activatedRoute.url);
  readonly connecte = this._sessionService.estConnecte;
  readonly titre = input<string>('');
  readonly isHome = computed(() => {
    const url = this.url();
    console.log(url);
    return (
      !url ||
      url.length === 0 ||
      url[0].path === '/' ||
      url[0].path === '' ||
      url[0].path === 'accueil'
    );
  });

  deconnexion() {
    this._sessionService.deconnexion();
  }

  back() {
    this._router.navigate(['/accueil']);
  }
}
