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
import { plus12heures } from '../util';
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
      this.removeNotif(action.notification.id)
    });
  }

  public gererNotifsManque(perso: Personnage | null) {
    if (environment.modeBorne || !perso) {
      return;
    }

    const data: LocalNotificationSchema[] = [];
    if (perso.alcool.active && !!perso.alcool.dernierePrise) {
      data.push(
        this.creerNotifManque(
          perso.nom,
          'Alcool',
          perso.alcool.dernierePrise,
          NOTIF_ID.MANQUE_ALCOOL,
        ),
      );
    }
    if (perso.drogue.active && !!perso.drogue.dernierePrise) {
      data.push(
        this.creerNotifManque(
          perso.nom,
          'Drogue',
          perso.drogue.dernierePrise,
          NOTIF_ID.MANQUE_DROGUE,
        ),
      );
    }
    if (perso.jeuArgent.active && !!perso.jeuArgent.dernierePrise) {
      data.push(
        this.creerNotifManque(
          perso.nom,
          "Jeu d'Argent",
          perso.jeuArgent.dernierePrise,
          NOTIF_ID.MANQUE_JEU_ARGENT,
        ),
      );
    }
    if (perso.sexe.active && !!perso.sexe.dernierePrise) {
      data.push(
        this.creerNotifManque(perso.nom, 'Sexe', perso.sexe.dernierePrise, NOTIF_ID.MANQUE_SEX),
      );
    }

    this.clearAndSend(data);
  }

  private creerNotifManque(
    nomPerso: string,
    nomAddiction: TypeAddiction,
    momentPrise: Date,
    id: NOTIF_ID,
  ): LocalNotificationSchema {
    const momentManque = !!environment.overideDelayNotif
      ? new Date(new Date().getTime() + environment.overideDelayNotif * 1000)
      : plus12heures(momentPrise);
    const schedule: Schedule = {
      at: momentManque,
      allowWhileIdle: false,
    };
    return {
      id: 10902160 + id,
      title: nomPerso,
      body: `Vous êtes en manque d'${nomAddiction} !`,
      schedule: schedule,
      largeIcon: 'icon',
      sound: 'tut_tut.wav',
    };
  }

  private clearAndSend(notifs: LocalNotificationSchema[]) {
    this.cancelPendingNotifs().pipe(
      switchMap(() => this.removeDeliveredNotifs()),
      switchMap(() => this.sendNotif(notifs))
    ).subscribe();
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
}
