import { TypeAddiction } from './models/addiction/Addiction';

export function plus12heures(date: Date) {
  return new Date(date.getTime() + 12 * 60 * 60 * 1000); //+12h
}

export function getArticleAddiction(addiction: TypeAddiction, contracte?: boolean) {
  switch (addiction) {
    case 'Alcool': {
      return contracte ? `d'` : `l'`;
    }
    case 'Drogue': {
      return contracte ? `de` : `la `;
    }
    case "Jeu d'Argent": {
      return contracte ? `de` : `aux `;
    }
    case 'Sexe': {
      return contracte ? `de` : `au `;
    }
  }
}

export function getNomAddiction(addiction: TypeAddiction) {
  switch (addiction) {
    case 'Alcool': {
      return 'alcool';
    }
    case 'Drogue': {
      return 'drogue';
    }
    case "Jeu d'Argent": {
      return "jeux d'argent";
    }
    case 'Sexe': {
      return 'sex';
    }
  }
}
