import { Component, inject, signal } from '@angular/core';
import { MatCard, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SessionService } from '../services/sessionService';
import { Router } from '@angular/router';
import { Conteneur } from '../conteneur/conteneur';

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
    Conteneur,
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
      console.log(joueur);
      this.sessionService.connexion(joueur).subscribe((p) => {
        if (p) {
          this._router.navigate(['/addictions']); //TODO: redirection vers fiche du joueur
        } else {
          this.afficherErreur('Womp womp');
        }
      });
    }
  }

  private afficherErreur(message: string) {
    this._snackBar.open(message, 'Fermer', {
      duration: 3000,
      verticalPosition: 'bottom',
      horizontalPosition: 'center',
    });
  }
}
