import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-esercizio1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './esercizio1.html',
})
export class Esercizio1Component {
  // ✅ Proprietà per controllare la visibilità del messaggio
  visibile = false;

  // ✅ Proprietà o metodo per restituire un nome
  nome(): string {
    return 'Mario Rossi';
  }

  // ✅ Funzione per alternare la visibilità
  toggleMessaggio() {
    this.visibile = !this.visibile;
  }

  // (opzionale, se serve ancora altrove)
  mostraMessaggio() {
    return this.visibile;
  }
}
