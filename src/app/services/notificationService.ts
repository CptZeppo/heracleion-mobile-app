import { Service } from '@angular/core';
import { environment } from '../../environments/environment';
import {
  CancelOptions,
  LocalNotifications,
  Schedule,
  ScheduleOptions,
} from '@capacitor/local-notifications';
import { LocalNotificationSchema } from '@capacitor/local-notifications/dist/esm/definitions';
import { TypeAddiction } from '../models/addiction/Addiction';
import { Personnage } from '../models/personnage/Personnage';
import { getNomAddiction, plus12heures } from '../util';
import { from, of, switchMap, tap } from 'rxjs';

export enum NOTIF_ID {
  MANQUE_ALCOOL,
  MANQUE_DROGUE,
  MANQUE_JEU_ARGENT,
  MANQUE_SEX,
}

@Service()
export class NotificationService {
  public init() {
    LocalNotifications.requestPermissions().then((r) => console.log('permissions', r));
    LocalNotifications.removeAllListeners();
    LocalNotifications.addListener('localNotificationActionPerformed', (action) => {
      this.removeNotif(action.notification.id);
    });
  }

  public gererNotifsManque(perso: Personnage | null) {
    if (environment.modeBorne || !perso) {
      return;
    }

    const data: LocalNotificationSchema[] = [];
    perso.addictions
      .forEach((addiction) => {
        if(addiction.active && !!addiction.dernierePrise) {
          data.push(this.creerNotifManque(perso.nom, addiction.type, addiction.dernierePrise));
        }
      });

    this.clearAndSend(data);
  }

  private creerNotifManque(
    nomPerso: string,
    typeAddiction: TypeAddiction,
    momentPrise: Date,
  ): LocalNotificationSchema {
    const momentManque = !!environment.overideDelayNotif
      ? new Date(new Date().getTime() + environment.overideDelayNotif * 1000)
      : plus12heures(momentPrise);
    const schedule: Schedule = {
      at: momentManque,
      allowWhileIdle: false,
    };
    const id = this.getIdManque(typeAddiction);
    return {
      id: 10902160 + id,
      title: nomPerso,
      body: `Vous êtes en manque d'${getNomAddiction(typeAddiction)} !`,
      schedule: schedule,
      largeIcon: 'icon',
      sound: 'tut_tut.wav',
    };
  }

  private clearAndSend(notifs: LocalNotificationSchema[]) {
    this.cancelPendingNotifs()
      .pipe(
        switchMap(() => this.removeDeliveredNotifs()),
        switchMap(() => this.sendNotif(notifs)),
      )
      .subscribe();
  }

  private sendNotif(notifs: LocalNotificationSchema[]) {
    const options: ScheduleOptions = {
      notifications: notifs,
    };

    return from(LocalNotifications.schedule(options)).pipe(
      tap((r) => console.log(`${r.notifications.length} notifications envoyées`)),
    );
  }

  private cancelPendingNotifs() {
    return from(LocalNotifications.getPending()).pipe(
      switchMap((pending) => {
        if (pending.notifications.length === 0) {
          return of(null);
        }
        const cancelOptions: CancelOptions = {
          notifications: pending.notifications,
        };
        return from(LocalNotifications.cancel(cancelOptions)).pipe(
          tap(() => console.log('notifs pending annulées')),
        );
      }),
    );
  }

  private removeNotif(id: number) {
    LocalNotifications.removeDeliveredNotificationsById({ ids: [id] }).then((r) =>
      console.log('removeDeliveredNotificationsById', r),
    );
  }

  public removeDeliveredNotifs() {
    return from(LocalNotifications.removeAllDeliveredNotifications()).pipe(
      tap((r) => console.log('removeAllDeliveredNotifications', r)),
    );
  }

  private getIdManque(addiction: TypeAddiction) {
    switch (addiction) {
      case 'ALCOOL': {
        return NOTIF_ID.MANQUE_ALCOOL;
      }
      case 'DROGUE': {
        return NOTIF_ID.MANQUE_DROGUE;
      }
      case 'JEUX_ARGENT': {
        return NOTIF_ID.MANQUE_JEU_ARGENT;
      }
      case 'SEXE': {
        return NOTIF_ID.MANQUE_SEX;
      }
    }
  }
}
