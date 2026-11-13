export interface Transaction {
  id: string;
  compte: string;
  credistick: string;
  montant: number;
  type: TypeTransaction;
}

export type TypeTransaction =  'COMPTE_VERS_CREDISTICK'  | 'CREDISTICK_VERS_COMPTE';
