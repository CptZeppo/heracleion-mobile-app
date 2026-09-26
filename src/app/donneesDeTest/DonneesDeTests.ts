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
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
    dateMAJ: newDate,
  } satisfies Personnage;

  const ia1 = {
    identifiant: 'idIA1',
    nom: 'IA 1',
    type: 'IA',
    famille: 'Lancaster',
    archetype: 'Ingénieur',
    momentManqueAlcool: null,
    momentManqueDrogue: null,
    momentManqueJeuArgent: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
    momentManqueSexe: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
    dateMAJ: newDate,
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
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
    dateMAJ: newDate,
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
  } satisfies Personnage;

  const ia2 = {
    identifiant: 'idIA2',
    nom: 'IA 2',
    type: 'IA',
    famille: 'Indépendant',
    archetype: 'Artisan',
    momentManqueAlcool: new Date(newDate.getTime() - 25 * 60 * 60 * 1000),
    momentManqueDrogue: null,
    momentManqueJeuArgent: null,
    momentManqueSexe: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
    dateMAJ: newDate,
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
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
    dateMAJ: newDate,
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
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
    dateMAJ: newDate,
    surdoseAlcool: 0,
    surdoseDrogue: 0,
    surdoseJeuArgent: 0,
    surdoseSexe: 0,
  } satisfies Personnage;

  const surdose = {
    identifiant: 'surdose',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    momentManqueAlcool: new Date(newDate.getTime() - 1.5 * 60 * 60 * 1000),
    momentManqueDrogue: new Date(newDate.getTime() + 10 * 1000),
    momentManqueJeuArgent: new Date(newDate.getTime() + 8 * 60 * 60 * 1000),
    momentManqueSexe: new Date(newDate.getTime() + 12 * 60 * 60 * 1000),
    dateMAJ: newDate,
    surdoseAlcool: 2,
    surdoseDrogue: 1,
    surdoseJeuArgent: 2,
    surdoseSexe: 3,
  } satisfies Personnage;

  return [humain1, ia1, humain2, ia2, tous, letal, surdose];
}
