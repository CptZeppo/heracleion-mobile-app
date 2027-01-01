import { computed, inject, Service, signal } from '@angular/core';
import { from, map, switchMap, tap } from 'rxjs';
import { HorlogeService } from './horlogeService';
import { Preferences } from '@capacitor/preferences';
import { NotificationService } from './notificationService';
import { LocalNotificationSchema } from '@capacitor/local-notifications/dist/esm/definitions';
import { SessionService } from './sessionService';
import { formateDateEnHeureMinute } from '../util';

@Service()
export class MortService {
  private readonly _notificationService = inject(NotificationService);
  private readonly _sessionService = inject(SessionService);

  private readonly _changementEtatApp = this._sessionService.changementEtatApp.pipe(
    tap((etat) => {
      if (etat == 'pause') {
        this.sauvegarde();
        return;
      }
      this.charger();
    }),
  );

  private readonly _horloge = inject(HorlogeService).horlogeSeconde.pipe(
    tap(() => this.updateTimers()),
  );

  private lastNotificationAction = signal<'pause' | 'raz' | 'rien'>('rien');
  private readonly _onActionNotification = this._notificationService.onActionNotification.pipe(
    tap((actionId) => console.log('Action recu : ', actionId)),
    tap((actionId) => {
      if (actionId === 'timer_mort_pause') {
        this.lastNotificationAction.set('pause');
        return;
      }
      if (actionId === 'timer_mort_raz') {
        this.lastNotificationAction.set('raz');
      }
    }),
  );

  private updateTimers() {
    if (this.timerActif()) {
      this._timer.update((v) => v + 1);
      this.contamination(this._timer() > 10 * 60);
    }
  }

  private readonly _perso = this._sessionService.personnage;
  private _timerActif = signal<boolean>(false);
  private _timer = signal<number>(0);

  public timerActif = this._timerActif.asReadonly();
  public timer = this._timer.asReadonly();
  public mort = computed(() => this.timer() > 5 * 60);
  public saleMort = computed(() => !!this._perso()?.dateContaminationSaleMort);

  private readonly keyDateSauvegarde = 'timer_mort_date_sauvegarde';
  private readonly keyActif = 'timer_mort_actif';
  private readonly keyValeur = 'timer_mort_valeur';

  private _notifs = signal<LocalNotificationSchema[]>([]);

  constructor() {
    this.charger();
    this._horloge.subscribe();
    this._onActionNotification.subscribe();
    this._changementEtatApp.subscribe();
  }

  public play() {
    this._timerActif.set(true);
    console.log('play');
    this.sendNotifMort();
  }

  public pause() {
    this._timerActif.set(false);
    this._notificationService.removeNotifsMort();
  }

  public reset() {
    this._timer.set(0);
    this._timerActif.set(false);
    this._notifs.set([]);
    this._notificationService.removeNotifsMort();
  }

  public contamination(contamine: boolean) {
    const oldValue = this.saleMort();
    console.log('contamine', contamine, 'oldValue', oldValue);
    if (oldValue !== contamine) {
      const perso = this._perso();
      if (perso) {
        perso.dateContaminationSaleMort = contamine ? new Date() : null;
        this._sessionService.update(perso);
      }
    }
  }

  public charger() {
    from(Preferences.get({ key: this.keyActif }))
      .pipe(
        map((v) => v.value == 'true'),
        tap((actif) => this._timerActif.set(actif)),
        switchMap(() =>
          from(Preferences.get({ key: this.keyDateSauvegarde })).pipe(map((v) => Number(v.value))),
        ),
        switchMap((time) => {
          return from(Preferences.get({ key: this.keyValeur })).pipe(
            map((v) => Number(v.value)),
            tap((valeur) => {
              const diff = (new Date().getTime() - time) / 1000;
              if (valeur > 0 && diff > 0) {
                this._timer.set(valeur + diff);
              }
            }),
          );
        }),
        tap(() => {
          console.log('actif', this.timerActif(), 'timer', this.timer());
          const action = this.lastNotificationAction();
          if (action == 'pause') {
            this.pause();
          }
          if (action == 'raz') {
            this.reset();
          }
          this.lastNotificationAction.set('rien');
        }),
        tap(() => {
          if (this.timer() > 60 * 60) {
            this.reset();
          }
          this.sendNotifMort();
        }),
      )
      .subscribe();
    this._notificationService.removeNotifsMort();
  }

  public sauvegarde() {
    const time = new Date().getTime();
    const actif = this._timerActif();
    const timer = this._timer();
    Preferences.set({ key: this.keyDateSauvegarde, value: String(time) });
    Preferences.set({ key: this.keyActif, value: String(actif) });
    Preferences.set({ key: this.keyValeur, value: String(timer) });
    const notifs = this._notifs();
    console.log('actif', this.timerActif(), 'timer', this.timer(), 'notifs', notifs.length);
    if (actif && notifs.length > 0) {
      this.sendNotifMort();
    }
  }

  private sendNotifMort() {
    if (!this.timerActif()) {
      return;
    }
    const now = Date.now();
    const valeurTimerMs = this._timer() * 1000;

    const momentMort = now + (5 * 60 * 1000 - valeurTimerMs);
    const momentSaleMort = now + (10 * 60 * 1000 - valeurTimerMs);
    this._notificationService.sendNotifMort(new Date(momentMort), new Date(momentSaleMort));
  }

  getMalusPvSaleMort() {
    if (!this.saleMort()) {
      return 0;
    }
    const dateContaminationSaleMort = this._perso()?.dateContaminationSaleMort ?? null;
    if (!dateContaminationSaleMort) {
      return 0;
    }
     const diffEnHeure = Math.abs(new Date().getTime() - dateContaminationSaleMort.getTime()) / (1000 * 60 * 60);
    const nbDemiJournees = ~~(diffEnHeure / 12);
    return -nbDemiJournees;
  }
}
