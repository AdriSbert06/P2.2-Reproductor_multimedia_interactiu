
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-dades',
  standalone: true,
  templateUrl: './dades.component.html',
  styleUrl: './dades.component.css'
})
export class DadesComponent {

  nom = input.required<string>();
  tipus = input.required<string>();
  hp = input.required<number>();

  confirmar = output<{
    nom: string;
    tipus: string;
    hp: number;
  }>();

  mostrarInformacio() {
    this.confirmar.emit({
      nom: this.nom(),
      tipus: this.tipus(),
      hp: this.hp()
    });
  }
}
