import { Routes } from '@angular/router';
import { Connexion } from './page-connexion/connexion';
import { PageAddictions } from './page-addictions/page-addictions.component';
import { estConnecterGuard } from './est-connecter-guard';
import { Accueil } from './page-accueil/accueil';
import { deconnexionGuard } from './deconnexion-guard';
import { PagePersonnage } from './page-personnage/page-personnage';
import { PageArgent } from './page-argent/page-argent';
import { PageSoins } from './page-soins/page-soins';
import { PagePiratage } from './page-hacker/page-piratage';
import { PageInterventionMedicale } from './page-intervention-medicale/page-intervention-medicale';
import { PageMort } from './page-mort/page-mort';

export const routes: Routes = [
  {
    path: '',
    component: Connexion,
    canActivate: [deconnexionGuard],
  },
  {
    path: 'accueil',
    component: Accueil,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'addictions',
    component: PageAddictions,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'personnage',
    component: PagePersonnage,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'argent',
    component: PageArgent,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'convalescence',
    component: PageSoins,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'piratage',
    component: PagePiratage,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'intervention-medicale',
    component: PageInterventionMedicale,
    canActivate: [estConnecterGuard],
  },
  {
    path: 'mort',
    component: PageMort,
    canActivate: [estConnecterGuard],
  },
  { path: '**', redirectTo: '' },
];
