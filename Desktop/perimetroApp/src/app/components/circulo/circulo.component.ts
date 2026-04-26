import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from 'src/app/models/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './circulo.component.html',
})
export class CirculoComponent {

  radio: number = 0;
  resultado: number = 0;
  mostrarResultado: boolean = false;

  calcular() {
    const c = new Circulo(this.radio);
    this.resultado = c.calcularPerimetro();
    this.mostrarResultado = true;
  }
}