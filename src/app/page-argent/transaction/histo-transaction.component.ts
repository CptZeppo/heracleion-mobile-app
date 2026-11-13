import { Component, computed, input } from '@angular/core';
import { Transaction } from '../../models/argent/transaction';

@Component({
  imports: [],
  selector: 'app-transaction',
  template: ` {{ texte() }}`,
  styles: [``],
})
export class HistoTransaction {
  readonly transaction = input<Transaction | null>(null);
  readonly typeHisto = input<'COMPTE' | 'CREDISTICK'>('CREDISTICK');
  protected readonly texte = computed(() => {
    const t = this.transaction();
    if (!t) {
      return '';
    }
    const isCompteVersCredistick = t.type === 'COMPTE_VERS_CREDISTICK';
    if (this.typeHisto() === 'CREDISTICK') {
      return `${isCompteVersCredistick ? '+' : '-'} ${t.montant}`;
    }

    const emeteur = isCompteVersCredistick ? t.compte : t.credistick;
    const recepteur = isCompteVersCredistick ? t.credistick : t.compte;
    return `${emeteur} --> ${t.montant}N$ --> ${recepteur}`;
  });
}
