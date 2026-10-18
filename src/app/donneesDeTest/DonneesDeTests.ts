import { Personnage } from '../models/personnage/Personnage';

export function getDonneesDeTest() {
  const newDate = new Date();
  const humain1 = {
    identifiant: 'idHumain1',
    nom: 'humain 1',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    alcool: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    drogue: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 1,
    },
    jeuArgent: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const ia1 = {
    identifiant: 'idIA1',
    nom: 'IA 1',
    type: 'IA',
    famille: 'Lancaster',
    archetype: 'Ingénieur',
    alcool: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 0,
    },
    drogue: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    jeuArgent: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const humain2 = {
    identifiant: 'idHumain2',
    nom: 'humain 2',
    type: 'Humain',
    famille: 'Maguyuk',
    archetype: 'Chercheur',
    alcool: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    drogue: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    jeuArgent: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const ia2 = {
    identifiant: 'idIA2',
    nom: 'IA 2',
    type: 'IA',
    famille: 'Indépendant',
    archetype: 'Artisan',
    alcool: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    drogue: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    jeuArgent: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const manque = {
    identifiant: 'manque',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    alcool: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 20 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 0,
    },
    drogue: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 12 * 60 * 60 * 1000 - 10 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 1,
    },
    jeuArgent: {
      active: true,
      dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const letal = {
    identifiant: 'letal',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    alcool: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 4,
      nbManquePrecedent: 2,
    },
    drogue: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    jeuArgent: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: false,
      dernierePrise: null,
      doses: 0,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  const surdose = {
    identifiant: 'surdose',
    nom: 'Toutes les addictions',
    type: 'Humain',
    famille: 'Karchenko',
    archetype: 'Administrateur',
    alcool: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 1,
      nbManquePrecedent: 2,
    },
    drogue: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 2,
      nbManquePrecedent: 0,
    },
    jeuArgent: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 3,
      nbManquePrecedent: 0,
    },
    sexe: {
      active: true,
      dernierePrise: new Date(newDate.getTime()),
      doses: 4,
      nbManquePrecedent: 0,
    },
    dateMAJ: newDate,
  } satisfies Personnage;

  return [humain1, ia1, humain2, ia2, manque, letal, surdose];
}
