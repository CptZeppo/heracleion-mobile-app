import { Transaction } from './transaction';

export interface Credistick {
  identifiant: string;
  solde: number;
  transactions: Transaction[];
}
