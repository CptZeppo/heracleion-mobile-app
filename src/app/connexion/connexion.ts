import { Component, inject, signal } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerAndroidScanningLibrary,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [
    MatCard,
    MatCardSubtitle,
    MatCardContent,
    ReactiveFormsModule,
    MatButton,
    MatLabel,
    MatFormField,
    MatInputModule,
    MatCardActions,
    MatIcon,
  ],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private _snackBar = inject(MatSnackBar);
  connexion = new FormGroup({
    identifiant: new FormControl('', Validators.required),
  });
  hasErrors = signal<boolean>(false);

  valider() {
    const joueur = this.connexion.value?.identifiant;
    if (this.connexion.get('identifiant')?.hasError('required') || !joueur) {
      this._snackBar.open('Womp womp', 'Fermer', {
        duration: 3000,
        verticalPosition: 'bottom',
        horizontalPosition: 'center',
      });
    } else {
      //TODO: redirection vers fiche du joueur
      this.connecteJoueur(joueur);
    }
  }

  public scanCode() {
    CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
      scanInstructions: "Scannez votre QrCode d'identification",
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
    }).then((result) => {
      this.connecteJoueur(result.ScanResult);
    });
  }

  private connecteJoueur(identifiant: string) {
    console.log(identifiant);
  }
}
