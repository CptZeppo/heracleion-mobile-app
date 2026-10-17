import { EffetAddiction } from './EffetAddiction';

export interface EtatsAddiction {
  absenceDose: EffetAddiction;
  uneDose: EffetAddiction;
  deuxDose: EffetAddiction;
  troisDose: EffetAddiction;
  quatreDose: EffetAddiction;
}

export const EFFETS_DROGUES_ALCOOLS: EtatsAddiction = {
  absenceDose: {
    pv: -1,
    texteMecanique:
      'Au deuxième effet de Manque - Vous ne pouvez plus utiliser les compétences spéciales de votre archétype',
    textRP: 'Vous êtes irascible',
    agonie: false,
  },
  uneDose: {
    pv: 0,
    texteMecanique: 'Dépendant de l’effet de la dose',
    textRP: 'Sensation de béatitude courte',
    agonie: false,
  },
  deuxDose: {
    pv: -1,
    texteMecanique: 'Votre excitation vous rend imprévisible',
    textRP: 'Vous marchez vite et Vous avez des TICs',
    agonie: false,
  },
  troisDose: {
    pv: -2,
    texteMecanique: 'Vous ne sentez plus la douleur, donc ne prenez plus la peine de vous défendre',
    textRP: 'Vous ne tenez plus en place Vous manquez de patience Vous parlez vite/fort',
    agonie: false,
  },
  quatreDose: {
    pv: 0,
    texteMecanique:
      'Non soignable par la chirurgie Nécessite une dose de Naloxone (cf : Artisanat)',
    textRP: 'Se tord de douleur avant la mort si pas de prise en charge',
    agonie: true,
  },
};

export const EFFETS_JEUX_ARGENT: EtatsAddiction = {
  absenceDose: {
    pv: -1,
    texteMecanique:
      'Au deuxième effet de Manque - Vous ne pouvez plus utiliser les compétences spéciales de votre archétype',
    textRP: 'Vous êtes irascible',
    agonie: false,
  },
  uneDose: {
    pv: 0,
    texteMecanique: 'Lance un dé',
    textRP: 'Sensation de béatitude courte',
    agonie: false,
  },
  deuxDose: {
    pv: -1,
    texteMecanique: 'Lance un dé',
    textRP: 'Vous jouez de plus en plus gros, même ce qui n’est pas à vous',
    agonie: false,
  },
  troisDose: {
    pv: -2,
    texteMecanique: 'Lance un dé',
    textRP: 'Vous voulez vous débarrasser de ce qui vous est proche pour chasser le mauvais oeil',
    agonie: false,
  },
  quatreDose: {
    pv: 0,
    texteMecanique: 'Vous n’êtes plus maître de vos choix',
    textRP:
      'Chaque décision doit être prise par pile ou face. Vous êtes obnubilé par le destin. Vous pourriez trahir sur un coup de tête…',
    agonie: true,
  },
};

export const EFFETS_PASSES: EtatsAddiction = {
  absenceDose: {
    pv: -1,
    texteMecanique:
      'Au deuxième effet de Manque - Vous ne pouvez plus utiliser les compétences spéciales de votre archétype',
    textRP: 'Vous êtes irascible',
    agonie: false,
  },
  uneDose: {
    pv: 0,
    texteMecanique: 'Tire une rose',
    textRP: 'Sensation de béatitude courte',
    agonie: false,
  },
  deuxDose: {
    pv: 0,
    texteMecanique: 'Tire une rose',
    textRP: 'Confiance démesurée Tout vous semble possible, à tort ou à raison',
    agonie: false,
  },
  troisDose: {
    pv: 0,
    texteMecanique: 'Tire une rose',
    textRP: 'Sang chaud, vous cherchez les ennuis',
    agonie: false,
  },
  quatreDose: {
    pv: 0,
    texteMecanique:
      'Au prochain effort (courir, se battre, etc.), vous tombez en Agonie d’une crise cardiaque',
    textRP: 'C’est plus de votre âge tout ce sport',
    agonie: false,
  },
};
