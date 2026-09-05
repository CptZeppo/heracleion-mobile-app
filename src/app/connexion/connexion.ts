import { Component, computed, inject, signal, Signal } from '@angular/core';
import { MatCard, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  imports: [
    MatCard,
    MatCardSubtitle,
    MatCardContent,
    ReactiveFormsModule,
    MatButton,
    MatLabel,
    MatFormField,
    MatInputModule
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
        horizontalPosition: 'center'
      });
    } else {
      //TODO: redirection vers fiche du joueur
      console.log(joueur);
    }
  }
}
