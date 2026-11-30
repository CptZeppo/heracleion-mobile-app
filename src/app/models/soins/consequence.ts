export interface Consequence {
  enumNumber: number;
  nom: string;
  description: string;
}
const CONSEQUENCES_COMMUNES: Consequence[] = [
  { enumNumber: 0, nom: 'Sauvé', description: 'Rien de grave ne vous est arrivé' },
  {
    enumNumber: 1,
    nom: 'Paralysé',
    description:
      'Vous perdez l’usage du membre ou de la partie du corps blessée.\n' +
      'Un augmentique ou une deuxième opération pourrait peut-être vous aider ?',
  },
  {
    enumNumber: 2,
    nom: 'Syndrome Post Traumatique',
    description:
      'Cette expérience vous a traumatisé et vous ne serez plus jamais le même.\n' +
      'Vous êtes colérique et facilement effrayé par ce qui vous a blessé.',
  },
  {
    enumNumber: 5,
    nom: 'Mort',
    description:
      'Votre corps n’a pas tenu le choc de la blessure ou de l’opération. Vous êtes mort.\n' +
      "Reste à savoir ce qu'on va faire de votre cadavre.",
  },
];

export const CONSEQUENCES_HUMAIN: Consequence[] = [
  ...CONSEQUENCES_COMMUNES,
  {
    enumNumber: 3,
    nom: 'Douleur fantôme',
    description:
      'Vous avez à présent constamment mal à la partie du corps qui a\n' +
      'été opérée. Cela vous gène dans tout acte quotidien.\n' +
      'Seule la morphine ou la drogue vous soulagera.',
  },
  {
    enumNumber: 4,
    nom: 'Nécrose',
    description:
      'Le membre opéré devient nécrosé, inutilisable et la nécrose risque\n' +
      'de se répandre. Une amputation en urgence ?',
  },
];

export const CONSEQUENCES_IA: Consequence[] = [
  ...CONSEQUENCES_COMMUNES,
  {
    enumNumber: 3,
    nom: 'Un fantôme dans la machine',
    description:
      'Les bugs et tics se multiplient exponentiellement, vous avez\n' +
      'énormément de mal à agir normalement.\n' +
      'Allez voir un Développeur de toute urgence.',
  },
  {
    enumNumber: 4,
    nom: 'Corruption',
    description:
      'Le membre opéré devient corrompu, inutilisable et la corruption\n' +
      'risque de se répandre. On retire la pièce ?',
  },
];
