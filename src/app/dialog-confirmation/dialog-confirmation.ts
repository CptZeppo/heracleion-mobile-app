import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    FormsModule,
  ],
  selector: 'app-dialog-confirmation',
  template: `
    <h2 mat-dialog-title>{{ data?.titre ?? 'Attention' }}</h2>
    <mat-dialog-content [innerHTML]="trustedHtml"></mat-dialog-content>
    <mat-dialog-actions>
      @if (data?.annuler) {
        <button matButton="tonal" [mat-dialog-close]="false" cdkFocusInitial>
          {{ data.annuler }}
        </button>
      }
      <button matButton="tonal" [mat-dialog-close]="true">
        {{ data?.valider ?? 'Valider' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [``],
})
export class DialogConfirmation {
  data = inject<ConfirmationData>(MAT_DIALOG_DATA);
  protected trustedHtml: any = this.data?.corps ?? "Confirmez-vous l'action ?";
}

export interface ConfirmationData {
  titre: string;
  corps: string;
  valider: string;
  annuler: string;
}
