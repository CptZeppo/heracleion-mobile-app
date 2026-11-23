export interface Transaction {
  montant: number;
  typeTransaction: TypeTransaction;
  date: Date;
}

export type TypeTransaction =  'COMPTE_VERS_CREDISTICK'  | 'CREDISTICK_VERS_COMPTE';
