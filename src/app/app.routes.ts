import { Routes } from '@angular/router';
import { Connexion } from './connexion/connexion';
import { Addictions } from './addictions/addictions';

export const routes: Routes = [
  {
    path: '',
    component: Connexion,
  },
  {
    path: 'addictions',
    component: Addictions,
  },
];
