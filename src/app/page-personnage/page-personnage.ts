import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';
import { Classe } from './classe/classe';
import { ResumePerso } from '../resume-perso/resumePerso';
import { ResumePersonnageDto } from '../models/ResumePersonnageDto';
import { Personnage } from '../models/personnage/Personnage';

@Component({
  imports: [Header, Classe, ResumePerso],
  selector: 'app-personnage',
  styleUrl: './page-personnage.scss',
  templateUrl: './page-personnage.html',
})
export class PagePersonnage {
  private readonly _session = inject(SessionService);
  protected readonly personnage = this._session.personnage;

  protected getResume(perso: Personnage) {
    return {
      nom: perso.nom,
      type: perso.type,
      famille: perso.famille,
      resumeAddictions: null,
    } satisfies ResumePersonnageDto as ResumePersonnageDto;
  }
}
