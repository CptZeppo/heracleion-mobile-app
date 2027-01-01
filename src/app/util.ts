import { TypeAddiction } from './models/addiction/Addiction';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerAndroidScanningLibrary,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import { from, map } from 'rxjs';
import { Personnage } from './models/personnage/Personnage';
import { PersonnageAddiction } from './models/personnage/PersonnageAddiction';

export function plus12heures(date: Date) {
  return new Date(date.getTime() + 12 * 60 * 60 * 1000); //+12h
}

export function plusXMinutes(nbMunutes: number, date?: Date) {
  return new Date(date ?? new Date().getTime() + nbMunutes * 60 * 1000); //+X minutes
}

export function milliSecsToMinutes(milliSecondes: number) {
  return Math.trunc(milliSecondes / 1000 / 60);
}

export function getArticleAddiction(addiction: TypeAddiction, contracte?: boolean) {
  switch (addiction) {
    case 'ALCOOL': {
      return contracte ? `d'` : `l'`;
    }
    case 'DROGUE': {
      return contracte ? `de` : `la `;
    }
    case 'JEUX_ARGENT': {
      return contracte ? `de` : `aux `;
    }
    case 'SEXE': {
      return contracte ? `de` : `au `;
    }
  }
}

export function getNomAddiction(addiction: TypeAddiction) {
  switch (addiction) {
    case 'ALCOOL': {
      return 'alcool';
    }
    case 'DROGUE': {
      return 'drogue';
    }
    case 'JEUX_ARGENT': {
      return "jeux d'argent";
    }
    case 'SEXE': {
      return 'sex';
    }
  }
}

export function scanQrCode() {
  return from(
    CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
      scanInstructions: 'Scannez un QrCode',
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

export function deserialiserPersonnage(perso: Personnage | null) {
  if (!perso) {
    return null;
  }
  perso.addictions.forEach(deserialiserPersonnageAddiction);
  perso.dateMAJ = new Date(perso.dateMAJ);
  perso.solde = perso.solde ?? 0;
  perso.addictions = perso.addictions ?? [];
  perso.classes = perso.classes ?? [];
  perso.transactions = perso.transactions ?? [];
  perso.sequelles = perso.sequelles ?? [];
  perso.dateFinConvalescence = perso.dateFinConvalescence
    ? new Date(perso.dateFinConvalescence)
    : null;
  perso.dateContaminationSaleMort = perso.dateContaminationSaleMort
    ? new Date(perso.dateContaminationSaleMort)
    : null;
  return perso;
}

export function deserialiserPersonnageAddiction(addiction: PersonnageAddiction) {
  addiction.dernierePrise = !!addiction.dernierePrise ? new Date(addiction.dernierePrise) : null;
  return addiction;
}

export function formatTimer(tempsEnMinute: number, format: 'h_m' | 'm_s') {
  const heure = tempsEnMinute / 60;
  const reste = Math.abs(tempsEnMinute % 60);

  const unite1 = format == 'h_m' ? 'h' : 'm';
  const unite2 = format == 'h_m' ? 'm' : 's';

  return Math.trunc(heure) + unite1 + ' ' + Math.trunc(reste) + unite2;
}

export function formateDateEnHeureMinute(dateFinConvalescence: Date) {
  const heureMinuteFormatter = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return heureMinuteFormatter.format(dateFinConvalescence);
}
