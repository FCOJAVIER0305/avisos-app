import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from 'src/app/models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './triangulo.component.html',
})
export class TrianguloComponent {

  lado1: number = 0;
  lado2: number = 0;
  lado3: number = 0;
  resultado: number = 0;
  mostrarResultado: boolean = false;

  calcular() {
    const t = new TrianguloEscaleno(this.lado1, this.lado2, this.lado3);
    this.resultado = t.calcularPerimetro();
    this.mostrarResultado = true;
  }
}