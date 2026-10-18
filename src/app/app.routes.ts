import { Routes } from '@angular/router';
import { Connexion } from './page-connexion/connexion';
import { PageAddictions } from './page-addictions/page-addictions.component';
import { connexionGuard } from './connexion-guard';

export const routes: Routes = [
  {
    path: '',
    component: Connexion,
  },
  {
    path: 'addictions',
    component: PageAddictions,
    canActivate: [connexionGuard],
  },
  { path: '**', redirectTo: '' },
];
