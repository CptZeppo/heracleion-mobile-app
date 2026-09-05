import { Service } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Personnage } from '../models/Personnage';
import { Addiction } from '../models/Addiction';
import { filter, from, map, Observable, of, mergeMap } from 'rxjs';


@Service()
export class PersonnageService {

  public sauvegardeDonneesDeTest() {
    const newDate = new Date();
    const humain1 = {
      identifiant: 'idHumain1',
      nom: 'humain 1',
      type: 'Humain',
      famille: 'Karchenko',
      archétype: 'Administrateur',
      alcool: {
        momentDeManque: new Date(newDate.getTime() + (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      drogue: {
        momentDeManque: new Date(newDate.getTime() - (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      jeuArgent: {
        momentDeManque: null
      } satisfies Addiction,
      sexe: {
        momentDeManque: null
      } satisfies Addiction,
      lastUpdate: newDate
    } satisfies Personnage;

    const ia1 = {
      identifiant: 'idIA1',
      nom: 'IA 1',
      type: 'I.A.',
      famille: 'Lancaster',
      archétype: 'Ingénieur',
      alcool: {
        momentDeManque: null
      } satisfies Addiction,
      drogue: {
        momentDeManque: null
      } satisfies Addiction,
      jeuArgent: {
        momentDeManque: new Date(newDate.getTime() + (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      sexe: {
        momentDeManque: new Date(newDate.getTime() - (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      lastUpdate: newDate
    } satisfies Personnage;

    const humain2 = {
      identifiant: 'idHumain2',
      nom: 'humain 2',
      type: 'Humain',
      famille: 'Maguyuk',
      archétype: 'Chercheur',
      alcool: {
        momentDeManque: new Date(newDate.getTime() + (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      drogue: {
        momentDeManque: null
      } satisfies Addiction,
      jeuArgent: {
        momentDeManque: null
      } satisfies Addiction,
      sexe: {
        momentDeManque: new Date(newDate.getTime() - (33 * 60 * 60 * 1000))
      } satisfies Addiction,
      lastUpdate: newDate
    } satisfies Personnage;

    const ia2 = {
      identifiant: 'idIA2',
      nom: 'IA 2',
      type: 'I.A.',
      famille: 'Indépendant',
      archétype: 'Artisan',
      alcool: {
        momentDeManque: new Date(newDate.getTime() - (25 * 60 * 60 * 1000))
      } satisfies Addiction,
      drogue: {
        momentDeManque: null
      } satisfies Addiction,
      jeuArgent: {
        momentDeManque: null
      } satisfies Addiction,
      sexe: {
        momentDeManque: new Date(newDate.getTime() + (8 * 60 * 60 * 1000))
      } satisfies Addiction,
      lastUpdate: newDate
    } satisfies Personnage;

    this.synchroniser([humain1, ia1, humain2, ia2]);
  }

  public synchroniser(personnages: Personnage[]) {
    personnages.forEach(perso => this.update(perso));
  }

  public update(personnage: Personnage) {
    this.findByIdentifiant(personnage.identifiant).pipe(
      filter(Boolean),
      map(local => {
        if (this.doitEtreMisAJourEnLocal(personnage, local)) {
          this.save(personnage);
        }
      })
    ).subscribe();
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
      value: JSON.stringify(personnage)
    });
  }

  public findByIdentifiant(identifiant: string): Observable<Personnage | null> {
    return from(Preferences.get({ key: identifiant }))
      .pipe(
        map(ret => ret.value ?? null),
        map(value => value ? JSON.parse(value) : null)
      );
  }

}
