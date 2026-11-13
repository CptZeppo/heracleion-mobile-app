import { TypeAddiction } from './models/addiction/Addiction';

export function plus12heures(date: Date) {
  return new Date(date.getTime() + 12 * 60 * 60 * 1000); //+12h
}

export function getArticleAddiction(addiction: TypeAddiction, contracte?: boolean) {
  switch (addiction) {
    case 'ALCOOL': {
      return contracte ? `d'` : `l'`;
    }
    case 'DROGUE': {
      return contracte ? `de` : `la `;
    }
    case 'JEUX_ARGENT': {
      return contracte ? `de` : `aux `;
    }
    case 'SEXE': {
      return contracte ? `de` : `au `;
    }
  }
}

export function getNomAddiction(addiction: TypeAddiction) {
  switch (addiction) {
    case 'ALCOOL': {
      return 'alcool';
    }
    case 'DROGUE': {
      return 'drogue';
    }
    case 'JEUX_ARGENT': {
      return "jeux d'argent";
    }
    case 'SEXE': {
      return 'sex';
    }
  }
}
