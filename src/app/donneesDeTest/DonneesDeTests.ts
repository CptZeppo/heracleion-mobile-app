import { Personnage } from '../models/Personnage';

export function getDonneesDeTest() {
  const newDate = new Date();
  const humain1 = {
    identifiant: 'idHumain1',
    nom: 'humain 1',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    momentManqueAlcool: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
    momentManqueDrogue: new Date(newDate.getTime() - 23 * 60 * 60 * 1000 - 59 * 60 * 1000),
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

  const tous = {
    identifiant: 'tous',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    momentManqueAlcool: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
    momentManqueDrogue: new Date(newDate.getTime() - 8 * 60 * 60 * 1000 - 59 * 60 * 1000),
    momentManqueJeuArgent: new Date(newDate.getTime() - 37 * 60 * 60 * 1000),
    momentManqueSexe: new Date(newDate.getTime() - 49 * 60 * 60 * 1000),
    lastUpdate: newDate,
  } satisfies Personnage;

  const letal = {
    identifiant: 'letal',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    momentManqueAlcool: new Date(newDate.getTime() - 49 * 60 * 60 * 1000),
    momentManqueDrogue: null,
    momentManqueJeuArgent: null,
    momentManqueSexe: null,
    lastUpdate: newDate,
  } satisfies Personnage;

  return [humain1, ia1, humain2, ia2, tous, letal];
}
