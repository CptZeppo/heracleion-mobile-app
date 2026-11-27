import { TypeTransaction } from './transaction';

export interface NewTransactionDto {
  identifiantPersonnage: string;
  identifiantCredistick: string;
  montant: number;
  typeTransaction: TypeTransaction;
}
