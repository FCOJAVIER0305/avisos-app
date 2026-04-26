import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CitaCardComponent } from 'src/app/components/cita-card/cita-card.component';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, CitaCardComponent]
})
export class CitasPage implements OnInit {

  citas: any[] = [];

  nuevaFrase: string = '';
  nuevoAutor: string = '';

  ngOnInit() {
    this.cargarCitas();
  }

  agregarCita() {
    if (this.nuevaFrase.trim() === '' || this.nuevoAutor.trim() === '') {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.citas.push({
      frase: this.nuevaFrase,
      autor: this.nuevoAutor
    });

    this.guardarCitas();

    this.nuevaFrase = '';
    this.nuevoAutor = '';
  }

  eliminarCita(index: number) {
    this.citas.splice(index, 1);
    this.guardarCitas();
  }

  guardarCitas() {
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }

  cargarCitas() {
    const data = localStorage.getItem('citas');
    if (data) {
      this.citas = JSON.parse(data);
    }
  }
}