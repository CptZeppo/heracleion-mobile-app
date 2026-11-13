import { Transaction } from './transaction';

export interface Credistick {
  id: string;
  solde: number;
  transactions: Transaction[];
}
