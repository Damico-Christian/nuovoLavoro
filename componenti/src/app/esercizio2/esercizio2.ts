import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-esercizio2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './esercizio2.html',
})
export class Esercizio2Component {
  // Array di elementi da visualizzare con *ngFor
  frutti = ['Mela', 'Banana', 'Arancia', 'Uva', 'Pera'];
}
