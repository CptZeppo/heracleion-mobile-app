export const AllLesions = ['Bras gauche' , 'Bras droit' , 'Jambe gauche' , 'Jambe droite' , 'Tête' , 'Buste' , 'Bassin'] as const;
export type TypeLesions = (typeof AllLesions)[number];
