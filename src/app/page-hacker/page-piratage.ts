import { Component } from '@angular/core';
import { Header } from '../header/header';
import { FormsModule } from '@angular/forms';
import { Conteneur } from '../conteneur/conteneur';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  imports: [Header, FormsModule, Conteneur, MatCard, MatCardHeader, MatCardTitle, MatCardContent],
  selector: 'app-page-piratage',
  styleUrl: './page-piratage.scss',
  templateUrl: './page-piratage.html',
})
export class PagePiratage {}
