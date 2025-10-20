import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-esercizio1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente1.html',
  styleUrl: './componente1.css'
})
export class Esercizio1Component {
  mostraMessaggio = signal(false);
  nome = signal('Marco');

  toggleMessaggio() {
    this.mostraMessaggio.update(val => !val);
  }
}