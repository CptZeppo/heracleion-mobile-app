import { Component, inject, signal } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent, MatCardTitle } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SessionService } from '../services/sessionService';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { Conteneur } from '../conteneur/conteneur';
import { Header } from '../header/header';
import { scanQrCode } from '../util';
import { TimerMort } from '../timer/timer-mort';
import { MortService } from '../services/mortService';

@Component({
  imports: [
    MatCard,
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
    MatCardTitle,
    TimerMort,
  ],
  selector: 'app-connexion',
  styleUrl: './connexion.scss',
  templateUrl: './connexion.html',
})
export class Connexion {
  private readonly _snackBar = inject(MatSnackBar);
  private readonly _router = inject(Router);
  private readonly sessionService = inject(SessionService);
  protected readonly timerMortActif = inject(MortService).timerActif;

  connexion = new FormGroup({
    identifiant: new FormControl('', Validators.required),
  });
  hasErrors = signal<boolean>(false);
  connexionImpossible = this.sessionService.connexionImpossible;

  valider() {
    const joueur = this.connexion.value?.identifiant;
    if (this.connexion.get('identifiant')?.hasError('required') || !joueur) {
      this.afficherErreur('Identifiant invalide');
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
    scanQrCode().subscribe((result) => this.connecteJoueur(result));
  }

  private connecteJoueur(identifiant: string) {
    this.sessionService.connexion(identifiant.replaceAll(' ', '')).subscribe((p) => {
      if (p) {
        this._router.navigate(['/accueil']);
      } else {
        this.afficherErreur('Connexion impossible');
      }
    });
  }
}
