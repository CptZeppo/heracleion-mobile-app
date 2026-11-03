import { Personnage } from '../models/personnage/Personnage';

export function getDonneesDeTest() {
  const newDate = new Date();
  const humain1 = {
    identifiantJoueur: 'idHumain1',
    nom: 'humain 1',
    type: 'HUMAIN',
    famille: 'Karchenko',
    addictions: [
      {
        type: 'DROGUE',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 1,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const ia1 = {
    identifiantJoueur: 'idIA1',
    nom: 'IA 1',
    type: 'IA',
    famille: 'Lancaster',
    addictions: [
      {
        type: 'ALCOOL',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 0,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const humain2 = {
    identifiantJoueur: 'idHumain2',
    nom: 'humain 2',
    type: 'HUMAIN',
    famille: 'Maguyuk',
    addictions: [
      {
        type: 'JEUX_ARGENT',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 0,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const ia2 = {
    identifiantJoueur: 'idIA2',
    nom: 'IA 2',
    type: 'IA',
    famille: 'Indépendant',
    addictions: [
      {
        type: 'SEXE',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 0,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const manque = {
    identifiantJoueur: 'manque',
    nom: 'Toutes les addictions',
    type: 'HUMAIN',
    famille: 'Karchenko',
    addictions: [
      {
        type: 'ALCOOL',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 20 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 0,
      },
      {
        type: 'DROGUE',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 12 * 60 * 60 * 1000 - 10 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 1,
      },
      {
        type: 'JEUX_ARGENT',
        active: true,
        dernierePrise: new Date(newDate.getTime() - 8 * 60 * 60 * 1000),
        doses: 0,
        nbManquePrecedent: 0,
      },
      {
        type: 'SEXE',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 0,
        nbManquePrecedent: 0,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const letal = {
    identifiantJoueur: 'letal',
    nom: 'Toutes les addictions',
    type: 'HUMAIN',
    famille: 'Karchenko',
    addictions: [
      {
        type: 'DROGUE',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 4,
        nbManquePrecedent: 2,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  const surdose = {
    identifiantJoueur: 'surdose',
    nom: 'Toutes les addictions',
    type: 'HUMAIN',
    famille: 'Karchenko',
    addictions: [
      {
        type: 'ALCOOL',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 1,
        nbManquePrecedent: 2,
      },
      {
        type: 'DROGUE',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 2,
        nbManquePrecedent: 0,
      },
      {
        type: 'JEUX_ARGENT',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 3,
        nbManquePrecedent: 0,
      },
      {
        type: 'SEXE',
        active: true,
        dernierePrise: new Date(newDate.getTime()),
        doses: 4,
        nbManquePrecedent: 0,
      },
    ],
    classes: [],
    dateMAJ: newDate,
  } satisfies Personnage;

  return [humain1, ia1, humain2, ia2, manque, letal, surdose];
}
