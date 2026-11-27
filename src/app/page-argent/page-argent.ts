import { Component, computed, inject, signal } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';
import { Conteneur } from '../conteneur/conteneur';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Credistick } from '../models/argent/credistick';
import { HistoTransaction } from './transaction/histo-transaction.component';
import { DataProvider } from '../services/dataProvider';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerAndroidScanningLibrary,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import { from, map, of, switchMap, tap } from 'rxjs';
import { MatSlider, MatSliderThumb } from '@angular/material/slider';
import { FormsModule } from '@angular/forms';
import { NetworkService } from '../services/network-service';
import { MatInput } from '@angular/material/input';
import { NewTransactionDto } from '../models/argent/newTransactionDto';

@Component({
  imports: [
    Header,
    Conteneur,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardActions,
    MatButton,
    MatIcon,
    MatCardSubtitle,
    HistoTransaction,
    MatSlider,
    MatSliderThumb,
    FormsModule,
    MatInput,
  ],
  selector: 'app-accueil',
  styleUrl: './page-argent.scss',
  templateUrl: './page-argent.html',
})
export class PageArgent {
  private readonly _session = inject(SessionService);
  private readonly _dataProvider = inject(DataProvider);
  protected readonly horsLigne = inject(NetworkService).horsLigne;

  protected readonly personnage = this._session.personnage;
  protected readonly creditstick = signal<Credistick | null>(null);
  protected montantNewTransaction = signal<number>(0);
  protected readonly newSoldeCompte = computed(
    () => (this.personnage()?.solde ?? 0) - this.montantNewTransaction(),
  );
  protected readonly newSoldeCredistick = computed(
    () => (this.creditstick()?.solde ?? 0) + this.montantNewTransaction(),
  );

  protected getCreditstickInfos(identifiant?: string) {
    const source = identifiant ? of(identifiant) : this.scanCreditstickId();
    source
      .pipe(
        switchMap((id) => this._dataProvider.findCredistickByIdentifiant(id)),
        tap((val) => {
          this.creditstick.set(val);
          this.montantNewTransaction.set(0);
        }),
      )
      .subscribe();
  }

  private scanCreditstickId() {
    return from(
      CapacitorBarcodeScanner.scanBarcode({
        hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
        scanInstructions: 'Scannez le QrCode du Crédistick',
        scanButton: false,
        scanText: 'Scan',
        cameraDirection: CapacitorBarcodeScannerCameraDirection.BACK,
        scanOrientation: CapacitorBarcodeScannerScanOrientation.PORTRAIT,
        cancelButtonAccessibilityLabel: 'Cancel scanning',
        torchButtonOnAccessibilityLabel: 'Turn off flashlight',
        torchButtonOffAccessibilityLabel: 'Turn on flashlight',
        android: {
          scanningLibrary: CapacitorBarcodeScannerAndroidScanningLibrary.ZXING,
        },
      }),
    ).pipe(map((result) => result.ScanResult));
  }

  protected sendTransaction(
    identifiantPersonnage: string,
    identifiantCredistick: string,
    montant: number,
  ) {
    const dto = {
      identifiantPersonnage: identifiantPersonnage,
      identifiantCredistick: identifiantCredistick,
      montant: Math.abs(montant),
      typeTransaction: montant > 0 ? 'COMPTE_VERS_CREDISTICK' : 'CREDISTICK_VERS_COMPTE',
    } satisfies NewTransactionDto as NewTransactionDto;
    this._dataProvider.sendTransaction(dto).subscribe(() => {
      this.refresh(identifiantCredistick);
    });
  }

  private refresh(identifiantCredistick: string) {
    this._session.refreshPerso();
    this.getCreditstickInfos(identifiantCredistick);
  }

  protected getStep(total: number) {
    return (total / 100).toFixed();
  }
}
