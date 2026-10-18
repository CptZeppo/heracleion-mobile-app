import { Component, inject, signal } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SessionService } from '../services/sessionService';
import { Router } from '@angular/router';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerAndroidScanningLibrary,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import { MatIcon } from '@angular/material/icon';
import { Conteneur } from '../conteneur/conteneur';
import { Header } from '../header/header';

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
    Conteneur,
    Header,
  ],
  selector: 'app-connexion',
  styleUrl: './connexion.scss',
  templateUrl: './connexion.html',
})
export class Connexion {
  private readonly _snackBar = inject(MatSnackBar);
  private readonly _router = inject(Router);
  connexion = new FormGroup({
    identifiant: new FormControl('', Validators.required),
  });
  hasErrors = signal<boolean>(false);

  private readonly sessionService = inject(SessionService);

  valider() {
    const joueur = this.connexion.value?.identifiant;
    if (this.connexion.get('identifiant')?.hasError('required') || !joueur) {
      this.afficherErreur('Womp womp');
    } else {
      this.connecteJoueur(joueur);
    }
  }

  private afficherErreur(message: string) {
    this._snackBar.open(message, 'Fermer', {
      duration: 3000,
      verticalPosition: 'bottom',
      horizontalPosition: 'center',
    });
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
    this.sessionService.connexion(identifiant).subscribe((p) => {
      if (p) {
        this._router.navigate(['/addictions']); //TODO: redirection vers fiche du joueur
      } else {
        this.afficherErreur('Womp womp');
      }
    });
  }
}
