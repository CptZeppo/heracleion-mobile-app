import { Routes } from '@angular/router';
import { Connexion } from './page-connexion/connexion';
import { PageAddictions } from './page-addictions/page-addictions.component';
import { estConnecterGuard } from './est-connecter-guard';
import { Accueil } from './page-accueil/accueil';
import { deconnexionGuard } from './deconnexion-guard';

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
  { path: '**', redirectTo: '' },
];
