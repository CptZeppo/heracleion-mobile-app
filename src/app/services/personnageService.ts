import { Service } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage } from '../models/Personnage';
import { from, map, Observable } from 'rxjs';

@Service()
export class PersonnageService {
  public sauvegardeDonneesDeTest() {
    const newDate = new Date();
    const humain1 = {
      identifiant: 'idHumain1',
      nom: 'humain 1',
      type: 'Humain',
      famille: 'Karchenko',
      archetype: 'Administrateur',
      momentManqueAlcool: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
      momentManqueDrogue: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      momentManqueJeuArgent: null,
      momentManqueSexe: null,
      lastUpdate: newDate,
    } satisfies Personnage;

    const ia1 = {
      identifiant: 'idIA1',
      nom: 'IA 1',
      type: 'I.A.',
      famille: 'Lancaster',
      archetype: 'Ingénieur',
      momentManqueAlcool: null,
      momentManqueDrogue: null,
      momentManqueJeuArgent: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
      momentManqueSexe: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      lastUpdate: newDate,
    } satisfies Personnage;

    const humain2 = {
      identifiant: 'idHumain2',
      nom: 'humain 2',
      type: 'Humain',
      famille: 'Maguyuk',
      archetype: 'Chercheur',
      momentManqueAlcool: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
      momentManqueDrogue: null,
      momentManqueJeuArgent: null,
      momentManqueSexe: new Date(newDate.getTime() - 33 * 60 * 60 * 1000),
      lastUpdate: newDate,
    } satisfies Personnage;

    const ia2 = {
      identifiant: 'idIA2',
      nom: 'IA 2',
      type: 'I.A.',
      famille: 'Indépendant',
      archetype: 'Artisan',
      momentManqueAlcool: new Date(newDate.getTime() - 25 * 60 * 60 * 1000),
      momentManqueDrogue: null,
      momentManqueJeuArgent: null,
      momentManqueSexe: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
      lastUpdate: newDate,
    } satisfies Personnage;

    this.synchroniser([humain1, ia1, humain2, ia2]);
  }

  public synchroniser(personnages: Personnage[]) {
    personnages.forEach((perso) => this.update(perso));
  }

  public update(personnage: Personnage) {
    this.findByIdentifiant(personnage.identifiant)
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
    const dateDistant = new Date(distant.lastUpdate);
    const dateLocal = new Date(local.lastUpdate);
    return dateDistant.getTime() < dateLocal.getTime();
  }

  public save(personnage: Personnage) {
    personnage.lastUpdate = new Date();
    Preferences.set({
      key: personnage.identifiant,
      value: JSON.stringify(personnage),
    });
  }

  public findByIdentifiant(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant })).pipe(
      map((ret) => ret.value ?? null),
      map((value) => this.deserialiserPersonnage(value)),
    );
  }

  private deserialiserPersonnage(json: string | null) {
    if (!json) {
      return null;
    }
    const perso = JSON.parse(json) as Personnage;
    perso.momentManqueAlcool = perso.momentManqueAlcool ? new Date(perso.momentManqueAlcool) : null;
    perso.momentManqueDrogue = perso.momentManqueDrogue ? new Date(perso.momentManqueDrogue) : null;
    perso.momentManqueJeuArgent = perso.momentManqueJeuArgent
      ? new Date(perso.momentManqueJeuArgent)
      : null;
    perso.momentManqueSexe = perso.momentManqueSexe ? new Date(perso.momentManqueSexe) : null;
    return perso;
  }
}
