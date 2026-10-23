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

    this.cancelPendingNotifs();
    this.removeDeliveredNotifs();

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

    this.sendNotif(data);
  }

  private creerNotifManque(
    nomPerso: string,
    nomAddiction: TypeAddiction,
    momentPrise: Date,
    id: NOTIF_ID,
  ): LocalNotificationSchema {
    const momentManque = plus12heures(momentPrise);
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
    };
  }

  private sendNotif(notifs: LocalNotificationSchema[]) {
    const options: ScheduleOptions = {
      notifications: notifs,
    };
    try {
      LocalNotifications.schedule(options).then((a) =>
        console.log(`${a.notifications.length} notifications envoyées`),
      );
    } catch (e) {
      console.error(e);
    }
  }

  private cancelPendingNotifs() {
    LocalNotifications.getPending().then((pending) => {
      if (pending.notifications.length === 0) {
        return;
      }
      const cancelOptions: CancelOptions = {
        notifications: pending.notifications,
      };
      try {
        LocalNotifications.cancel(cancelOptions).then(() => 'notifs pending annulées');
      } catch (e) {
        console.error(e);
      }
    });
  }

  private removeNotif(id: number) {
    LocalNotifications.removeDeliveredNotificationsById({ ids: [id] }).then((r) =>
      console.log('removeDeliveredNotificationsById', r),
    );
  }

  public removeDeliveredNotifs() {
    LocalNotifications.removeAllDeliveredNotifications().then((r) =>
      console.log('removeAllDeliveredNotifications', r),
    );
  }
}
