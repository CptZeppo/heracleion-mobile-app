import { Component, effect, input } from '@angular/core';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { Conteneur } from '../conteneur/conteneur';
import { ResumePersonnageDto } from '../models/personnage/ResumePersonnageDto';
import { Modificateurs } from '../models/Modificateurs';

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
    @let modif = modificateurs();
    <app-conteneur>
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            {{ resume.nom }}
          </mat-card-title>
          <mat-card-subtitle
            >{{ resume.type }} - {{ resume.famille }}
            @if (modif && modif.saleMort) {
              <span> - </span><span class="texte-secondary">Sale-Mort</span>
            }
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          @if (modif) {
            @if (modif.agonie) {
              <div class="alerte">Vous êtes a l'agonie !</div>
            }
            @if (modif.convalescence) {
              <div class="texte-secondary">Vous êtes êtes en convalescence</div>
            }
            <div class="texte-secondary">
              {{ getTexteEffet(modif.malusPv) }}
            </div>
            <div>
              {{ getTexteAddictions(modif.nbAddictions) + ' ' + getTexteManque(modif.nbManques) }}
            </div>
            <div>
              {{ getTexteSequelles(modif.nbSequelles) }}
            </div>
          }
        </mat-card-content>
      </mat-card>
    </app-conteneur>
  `,
  styles: [``],
})
export class ResumePerso {
  readonly resumePersonnage = input.required<ResumePersonnageDto>();
  readonly modificateurs = input<Modificateurs | null>(null);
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

  protected getTexteSequelles(nbSequelles: number): string {
    if (nbSequelles <= 0) {
      return '';
    }
    const pluriel = nbSequelles > 1 ? 's' : '';
    return `${nbSequelles} séquelle${pluriel}`;
  }
}
