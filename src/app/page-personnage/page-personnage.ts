import { Component, computed, inject } from '@angular/core';
import { Header } from '../header/header';
import { SessionService } from '../services/sessionService';
import { Classe } from './classe/classe';
import { ResumePerso } from '../resume-perso/resumePerso';
import { ResumePersonnageDto } from '../resume-perso/ResumePersonnageDto';

@Component({
  imports: [Header, Classe, ResumePerso],
  selector: 'app-accueil',
  styleUrl: './page-personnage.scss',
  templateUrl: './page-personnage.html',
})
export class PagePersonnage {
  private readonly _session = inject(SessionService);
  protected readonly personnage = this._session.personnage;
  protected readonly resumePerso = computed(() => {
    const perso = this.personnage();
    if (!perso) {
      return null;
    }
    return {
      nom: perso.nom,
      type: perso.type,
      famille: perso.famille,
      resumeAddictions: null,
    } satisfies ResumePersonnageDto as ResumePersonnageDto;
  });
}
