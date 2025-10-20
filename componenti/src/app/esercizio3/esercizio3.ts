import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Studente {
  nome: string;
  voto: number;
}

@Component({
  selector: 'app-esercizio3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './esercizio3.html',
})
export class Esercizio3Component {
  studenti: Studente[] = [];
  nuovoStudente: Studente = { nome: '', voto: 0 };

  aggiungiStudente() {
    if (this.nuovoStudente.nome.trim()) {
      this.studenti.push({ ...this.nuovoStudente });
      this.nuovoStudente = { nome: '', voto: 0 };
    }
  }

  eliminaStudente(index: number) {
    this.studenti.splice(index, 1);
  }
}
