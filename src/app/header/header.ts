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
        <button (click)="back()" matButton="filled">
          <mat-icon svgIcon="arrow_back"></mat-icon>
        </button>
      }
    </span>
    <h3>{{ titre() }}</h3>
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
    const urls = this.url();
    return (!urls || urls.length === 0 || urls[0].path === '/')
  });

  deconnexion() {
    this._sessionService.deconnexion();
  }

  back() {
    this._router.navigate(['/']);
  }
}
