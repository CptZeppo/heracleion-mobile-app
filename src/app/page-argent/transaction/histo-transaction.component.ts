import { Component, computed, input } from '@angular/core';
import { Transaction } from '../../models/argent/transaction';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-transaction',
  template: `
    @let list = transactions();
    @if (list && list.length > 0) {
      <details>
        <summary>Historique</summary>
        @for (transaction of list; track transaction.date) {
          # {{ transaction.date | date: 'dd/MM hh:mm' }} : {{ texte(transaction) }} <br />
        }
      </details>
    }
  `,
  styles: [``],
})
export class HistoTransaction {
  readonly transactions = input<Transaction[]>([]);
  readonly typeHisto = input<'COMPTE' | 'CREDISTICK'>('CREDISTICK');

  protected texte(transaction: Transaction) {
    if (!transaction) {
      return '';
    }
    console.log(transaction);
    const signe = this.getSigne(
      this.typeHisto() === 'COMPTE',
      transaction.typeTransaction === 'COMPTE_VERS_CREDISTICK',
    );

    return `${signe} ${transaction.montant} N$`;
  }

  private getSigne(isCompte: boolean, isCompteVersCredistick: boolean) {
    console.log(isCompte, isCompteVersCredistick);
    if (isCompte) {
      return isCompteVersCredistick ? '+' : '-';
    }
    return isCompteVersCredistick ? '-' : '+';
  }
}
