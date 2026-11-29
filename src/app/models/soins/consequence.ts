export interface Consequence {
  nom: string;
  description: string;
}
const CONSEQUENCES_COMMUNES: Consequence[] = [
  { nom: 'Sauvé', description: 'Rien de grave ne vous est arrivé' },
  {
    nom: 'Paralysé',
    description:
      'Vous perdez l’usage du membre ou de la partie du corps blessée.\n' +
      'Un augmentique ou une deuxième opération pourrait peut-être vous aider ?',
  },
  {
    nom: 'Syndrome Post Traumatique',
    description:
      'Cette expérience vous a traumatisé et vous ne serez plus jamais le même.\n' +
      'Vous êtes colérique et facilement effrayé par ce qui vous a blessé.',
  },
  {
    nom: 'Mort',
    description:
      'Votre corps n’a pas tenu le choc de la blessure ou de l’opération. Vous êtes mort.\n' +
      "Reste à savoir ce qu'on va faire de votre cadavre.",
  },
];

export const CONSEQUENCES_HUMAIN: Consequence[] = [
  ...CONSEQUENCES_COMMUNES,
  {
    nom: 'Douleur fantôme',
    description:
      'Vous avez à présent constamment mal à la partie du corps qui a\n' +
      'été opérée. Cela vous gène dans tout acte quotidien.\n' +
      'Seule la morphine ou la drogue vous soulagera.',
  },
  {
    nom: 'Nécrose',
    description:
      'Le membre opéré devient nécrosé, inutilisable et la nécrose risque\n' +
      'de se répandre. Une amputation en urgence ?',
  },
];

export const CONSEQUENCES_IA: Consequence[] = [
  ...CONSEQUENCES_COMMUNES,
  {
    nom: 'Un fantôme dans la machine',
    description:
      'Les bugs et tics se multiplient exponentiellement, vous avez\n' +
      'énormément de mal à agir normalement.\n' +
      'Allez voir un Développeur de toute urgence.',
  },
  {
    nom: 'Corruption',
    description:
      'Le membre opéré devient corrompu, inutilisable et la corruption\n' +
      'risque de se répandre. On retire la pièce ?',
  },
];
