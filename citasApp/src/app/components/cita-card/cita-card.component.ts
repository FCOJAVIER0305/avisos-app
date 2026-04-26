import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cita-card',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './cita-card.component.html',
})
export class CitaCardComponent {

  @Input() frase: string = '';
  @Input() autor: string = '';

  @Output() eliminar = new EventEmitter<void>();

  eliminarCita() {
    this.eliminar.emit();
  }
}