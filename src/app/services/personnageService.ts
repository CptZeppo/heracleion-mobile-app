import { Service, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage} from '../models/personnage/Personnage';
import { from, map, Observable } from 'rxjs';
import { PersonnageAddiction } from '../models/personnage/PersonnageAddiction';
import { getDonneesDeTest } from '../donneesDeTest/DonneesDeTests';

@Service()
export class PersonnageService {
  readonly horsLigne = signal<boolean>(false);
  readonly aEnvoyerAuServer = signal<Map<string, Personnage>>(new Map<string, Personnage>());

  public synchroniser() {
    const data = getDonneesDeTest(); //TODO replacer par la récupération des infos du backend
    this.changer(data);
  }

  public clearCache() {
    Preferences.clear().then(() => console.log("cache vidé"));
  }

  public changer(personnages: Personnage[]) {
    personnages.forEach((perso) => this.update(perso));
  }

  public update(personnage: Personnage) {
    this.findByIdentifiant(personnage.identifiantJoueur)
      .pipe(
        map((local) => {
          if (local === null || this.doitEtreMisAJourEnLocal(personnage, local)) {
            this.save(personnage);
          }
        }),
      )
      .subscribe();
  }

  private doitEtreMisAJourEnLocal(local: Personnage, distant: Personnage): boolean {
    const dateDistant = new Date(distant.dateMAJ);
    const dateLocal = new Date(local.dateMAJ);
    return dateDistant.getTime() < dateLocal.getTime();
  }

  public save(personnage: Personnage) {
    personnage.dateMAJ = new Date();
    Preferences.set({
      key: personnage.identifiantJoueur.toLocaleLowerCase(),
      value: JSON.stringify(personnage),
    });
    if (this.horsLigne()) {
      this.aEnvoyerAuServer.update((map) => map.set(personnage.identifiantJoueur, personnage));
    } else {
      this.aEnvoyerAuServer.update((map) => {
        map.delete(personnage.identifiantJoueur);
        return map;
      });
    }
  }

  public findByIdentifiant(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant.toLocaleLowerCase() })).pipe(
      map((ret) => ret.value ?? null),
      map((value) => this.deserialiserPersonnage(value)),
    );
  }

  private deserialiserPersonnage(json: string | null) {
    if (!json) {
      return null;
    }
    const perso = JSON.parse(json) as Personnage;
    perso.alcool = this.deserialiserPersonnageAddiction(perso.alcool);
    perso.drogue = this.deserialiserPersonnageAddiction(perso.drogue);
    perso.jeuArgent = this.deserialiserPersonnageAddiction(perso.jeuArgent);
    perso.sexe = this.deserialiserPersonnageAddiction(perso.sexe);
    perso.dateMAJ = new Date(perso.dateMAJ);
    return perso;
  }

  private deserialiserPersonnageAddiction(addiction: PersonnageAddiction) {
    addiction.dernierePrise = !!addiction.dernierePrise ? new Date(addiction.dernierePrise) : null;
    return addiction;
  }
}
