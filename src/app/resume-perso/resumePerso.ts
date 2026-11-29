import { Component, effect, input } from '@angular/core';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { Conteneur } from '../conteneur/conteneur';
import { ResumePersonnageDto } from '../models/ResumePersonnageDto';

@Component({
  imports: [
    Conteneur,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    Conteneur,
    MatCardSubtitle,
  ],
  selector: 'app-resume-perso',
  template: `
    @let resume = resumePersonnage();
    @if (resume) {
      <app-conteneur>
        <mat-card>
          <mat-card-header>
            <mat-card-title>
              {{ resume.nom }}
            </mat-card-title>
            <mat-card-subtitle>{{ resume.type }} - {{ resume.famille }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            @let resumeAddictions = resume.resumeAddictions;
            @if (resumeAddictions) {
              @if (resumeAddictions.agonie) {
                <div class="alerte">Vous êtes a l'agonie !</div>
              }
              {{
                getTexteAddictions(resumeAddictions.nbAddictions) +
                  ' ' +
                  getTexteManque(resumeAddictions.nbManques)
              }}
              <div class="texte-secondary">
                {{ getTexteEffet(resumeAddictions.malusPv) }}
              </div>
            }
          </mat-card-content>
        </mat-card>
      </app-conteneur>
    }
  `,
  styles: [``],
})
export class ResumePerso {
  readonly resumePersonnage = input<ResumePersonnageDto | null>(null);
  readonly t = effect(() => console.log(this.resumePersonnage()));

  protected getTexteAddictions(nbAddictions: number): string {
    if (nbAddictions <= 0) {
      return '';
    }
    const pluriel = nbAddictions > 1 ? 's' : '';
    return `${nbAddictions} addiction${pluriel}`;
  }

  protected getTexteManque(nbManques: number): string {
    if (nbManques <= 0) {
      return '';
    }
    const pluriel = nbManques > 1 ? 's' : '';
    return `dont ${nbManques} en manque${pluriel}`;
  }

  protected getTexteEffet(malusPv: number): string {
    if (malusPv >= 0) {
      return '';
    }
    const pluriel = malusPv > 1 ? 's' : '';
    return `Santé max ${malusPv} PV${pluriel}`;
  }
}
