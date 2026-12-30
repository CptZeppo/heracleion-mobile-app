import { computed, inject, Service, signal } from '@angular/core';
import { Personnage } from '../models/personnage/Personnage';
import { PersonnageService } from './personnageService';
import { switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from './notificationService';
import { App } from '@capacitor/app';
import { environment } from '../../environments/environment';
import { DataProvider } from './dataProvider';
import { NetworkService } from './network-service';
import { LoaderService } from './loaderService';
import { MortService } from './mortService';

@Service()
export class SessionService {
  private readonly _personnage = signal<Personnage | null>(null);
  readonly personnage = this._personnage.asReadonly();
  readonly estConnecte = computed(() => !!this.personnage());
  private pauseTime = signal<Date | null>(null);

  private readonly _dataProvider = inject(DataProvider);
  private readonly _personnageService = inject(PersonnageService);
  private readonly _router = inject(Router);
  private readonly _notificationService = inject(NotificationService);
  private readonly _networkService = inject(NetworkService);
  private readonly _loaderService = inject(LoaderService);
  private readonly _mortService = inject(MortService);
  readonly connexionImpossible = computed(
    () => this._personnageService.cacheSize() == 0 && this._networkService.horsLigne(),
  );

  public init() {
    App.removeAllListeners();
    App.addListener('resume', () => {
      console.log('resume');
      this._mortService.charger();
      const diff = (new Date().getTime() - (this.pauseTime()?.getTime() ?? 0)) / 1000;
      if (diff > environment.tempsMaxPauseAvantDecoEnSecondes) {
        this.deconnexion();
        return;
      }
      if (this.estConnecte()) {
        this._notificationService.removeDeliveredNotifs().subscribe();
      }
    });
    App.addListener('pause', () => {
      console.log('pause');
      this.pauseTime.set(new Date());
      this._mortService.sauvegarde();
    });
    App.addListener('backButton', () => {
      if (this.estConnecte()) {
        this._router.navigate(['/accueil']);
      }
    });
  }

  public connexion(identifiant: string) {
    this._loaderService.startLoading();
    return this._dataProvider.findByIdentifiantJoueur(identifiant).pipe(
      switchMap((p) => {
        if (p) {
          return this._personnageService.updateCache(p, true);
        }
        console.warn('Impossible de joindre le serveur on passe sur le cache');
        return this._personnageService.loadFromCache(identifiant);
      }),
      tap((perso) => this._personnage.set(perso)),
      tap((perso) => console.warn(perso)),
      tap((perso) => this._notificationService.gererNotifsManque(perso)),
      tap(() => this._loaderService.stopLoading()),
    );
  }

  public deconnexion() {
    this._personnage.set(null);
    this._router.navigate(['/']);
  }

  public update(newPerso: Personnage) {
    newPerso.dateMAJ = new Date();
    this._personnage.set({
      ...newPerso,
    });
    this._personnageService.saveModifications(newPerso).subscribe();
    this._notificationService.gererNotifsManque(newPerso);
  }

  refreshPerso() {
    const perso = this.personnage();
    if (perso) {
      this.connexion(perso.identifiant).subscribe();
    }
  }
}
