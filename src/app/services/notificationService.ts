import { Service } from '@angular/core';
import { environment } from '../../environments/environment';
import {
  CancelOptions,
  LocalNotifications,
  Schedule,
  ScheduleOptions,
} from '@capacitor/local-notifications';
import {
  LocalNotificationDescriptor,
  LocalNotificationSchema,
} from '@capacitor/local-notifications/dist/esm/definitions';
import { TypeAddiction } from '../models/addiction/Addiction';
import { Personnage } from '../models/personnage/Personnage';
import { getNomAddiction, plus12heures } from '../util';
import { from, of, Subject, switchMap, tap } from 'rxjs';

export enum NOTIF_ID {
  MANQUE_ALCOOL = 10902160,
  MANQUE_DROGUE,
  MANQUE_JEU_ARGENT,
  MANQUE_SEX,
  MORT,
  SALE_MORT,
  MORT_INFOS,
  CONVALESCENCE,
  FIN_CONVALESCENCE,
}

@Service()
export class NotificationService {
  public readonly onActionNotification = new Subject<string>();

  readonly heureMinuteFormatter = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  public init() {
    LocalNotifications.requestPermissions().then((r) => {
      console.log('permissions', r);
      if (r.display == 'granted') {
        LocalNotifications.removeAllListeners();
        LocalNotifications.addListener('localNotificationActionPerformed', (action) => {
          this.removeNotif(action.notification.id);
          this.onActionNotification.next(action.actionId);
        });
        LocalNotifications.registerActionTypes({
          types: [
            {
              id: 'TIMER_MORT_ACTIONS',
              actions: [
                {
                  id: 'timer_mort_pause',
                  title: 'Pause',
                },
                {
                  id: 'timer_mort_raz',
                  title: 'Raz',
                },
              ],
            },
          ],
        });
      }
    });
  }

  public gererNotifsManque(perso: Personnage | null) {
    if (environment.modeBorne || !perso) {
      return;
    }

    const data: LocalNotificationSchema[] = [];
    perso.addictions.forEach((addiction) => {
      if (addiction.active && !!addiction.dernierePrise) {
        data.push(this.creerNotifManque(perso.nom, addiction.type, addiction.dernierePrise));
      }
    });
    this.sendNotif(data);
  }

  private creerNotifManque(nomPerso: string, typeAddiction: TypeAddiction, momentPrise: Date) {
    const momentManque = !!environment.overrideDelayNotif
      ? new Date(new Date().getTime() + environment.overrideDelayNotif * 1000)
      : plus12heures(momentPrise);
    const schedule: Schedule = {
      at: momentManque,
      allowWhileIdle: false,
    };
    const id = this.getIdManque(typeAddiction);
    return {
      id: id,
      title: nomPerso,
      largeBody: `Vous êtes en manque d'${getNomAddiction(typeAddiction)} !`,
      schedule: schedule,
      largeIcon: 'icon',
      sound: 'tut_tut.wav',
    } as LocalNotificationSchema satisfies LocalNotificationSchema;
  }

  private clearAndSend(notifs: LocalNotificationSchema[]) {
    this.cancelPendingNotifs()
      .pipe(switchMap(() => this.sendNotif(notifs)))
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

  sendNotifMort(mort: Date, saleMort: Date) {
    const notifInfo = {
      id: NOTIF_ID.MORT_INFOS,
      title: `Vous serez mort à ${this.heureMinuteFormatter.format(mort)}`,
      largeBody: `et porteur de la Sale-Mort à ${this.heureMinuteFormatter.format(saleMort)}`,
      largeIcon: 'icon',
      actionTypeId: 'TIMER_MORT_ACTIONS',
    } as LocalNotificationSchema satisfies LocalNotificationSchema;

    const notifMort = {
      id: NOTIF_ID.MORT,
      title: `Vous êtes MORT`,
      largeIcon: 'icon',
      schedule: {
        at: mort,
        allowWhileIdle: false,
      },
    } as LocalNotificationSchema satisfies LocalNotificationSchema;

    const notifSaleMort = {
      id: NOTIF_ID.SALE_MORT,
      title: `Vous êtes porteur de la SALE-MORT`,
      largeIcon: 'icon',
      schedule: {
        at: saleMort,
        allowWhileIdle: false,
      },
    } as LocalNotificationSchema satisfies LocalNotificationSchema;

    console.log('send notifications mort');
    this.sendNotif([notifInfo, notifMort, notifSaleMort]);
  }

  removeNotifsPersonnage() {
    return this.removeNotifications([
      NOTIF_ID.MANQUE_ALCOOL,
      NOTIF_ID.MANQUE_DROGUE,
      NOTIF_ID.MANQUE_JEU_ARGENT,
      NOTIF_ID.MANQUE_SEX,
      NOTIF_ID.CONVALESCENCE,
      NOTIF_ID.FIN_CONVALESCENCE,
    ]);
  }

  removeNotifsMort() {
    this.removeNotifications([NOTIF_ID.MORT]).subscribe();
  }

  private removeNotifications(ids: NOTIF_ID[]) {
    console.log('removeNotifications', ids);
    const cancels = ids.map((id) => {
      return {
        id: id,
      } as LocalNotificationDescriptor satisfies LocalNotificationDescriptor;
    });
    return from(LocalNotifications.cancel({ notifications: cancels })).pipe(
      switchMap(() => from(LocalNotifications.removeDeliveredNotificationsById({ ids: ids }))),
    );
  }

  sendNotifConvalescence(dateFinConvalescence: Date) {
    const notifConvalescence = {
      id: NOTIF_ID.CONVALESCENCE,
      title: `Vous êtes en convalescence`,
      largeBody:  `Vous êtes en convalescence jusqu'à ${this.heureMinuteFormatter.format(dateFinConvalescence)}`,
      largeIcon: 'icon',
    } as LocalNotificationSchema satisfies LocalNotificationSchema;

    const notifFinConvalescence = {
      id: NOTIF_ID.FIN_CONVALESCENCE,
      title: `Convalescence terminée`,
      largeBody: `Vous êtes en pleine forme`,
      largeIcon: 'icon',
      schedule: {
        at: dateFinConvalescence,
        allowWhileIdle: false,
      },
    } as LocalNotificationSchema satisfies LocalNotificationSchema;

    console.log('send notifications convalescence');
    this.sendNotif([notifConvalescence, notifFinConvalescence]);
  }
}
